import React, { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import Button from '../common/Button';
import Notification from '../common/Notification';

interface MFAFormProps {
  email: string;
  onVerify: (code: string) => Promise<{ success: boolean; message: string }>;
}

const MFAForm: React.FC<MFAFormProps> = ({ email, onVerify }) => {
  const [code, setCode] = useState<string[]>(Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/[^0-9]/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setError('Please enter the complete 6-digit code.');
      return;
    }
    setIsLoading(true);
    setError('');
    const result = await onVerify(fullCode);
    if (!result.success) {
      setError(result.message);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center">
        <p className="text-gray-300">
          A verification code has been sent to your registered device. Please enter the code below for {email}.
        </p>
      </div>
      <Notification type="error" message={error} />
      <div className="flex justify-center space-x-2">
        {code.map((digit, index) => (
          <input
            key={index}
            // FIX: Corrected the ref callback to have a void return type, resolving a TypeScript assignment error.
            ref={el => { inputsRef.current[index] = el }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-12 h-14 text-center text-2xl font-semibold bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            disabled={isLoading}
          />
        ))}
      </div>
      <Button type="submit" isLoading={isLoading}>
        Verify Code
      </Button>
    </form>
  );
};

export default MFAForm;
