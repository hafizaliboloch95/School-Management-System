
import React, { useState, useRef, useEffect, ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';
import Button from '../common/Button';
import Notification from '../common/Notification';

interface MFAFormProps {
  email: string;
  onVerify: (code: string) => Promise<{ success: boolean; message: string }>;
  onResend?: () => Promise<{ success: boolean; message: string }>;
}

const MFAForm: React.FC<MFAFormProps> = ({ email, onVerify, onResend }) => {
  const [code, setCode] = useState<string[]>(Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [resendTimer, setResendTimer] = useState(0);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let timer: number;
    if (resendTimer > 0) {
      timer = window.setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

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

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.every(char => /[0-9]/.test(char))) {
        const newCode = [...code];
        pastedData.forEach((char, index) => {
            if (index < 6) newCode[index] = char;
        });
        setCode(newCode);
        inputsRef.current[Math.min(pastedData.length - 1, 5)]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setNotification({ type: 'error', message: 'Please enter the complete 6-digit code.' });
      return;
    }
    setIsLoading(true);
    setNotification(null);
    const result = await onVerify(fullCode);
    if (!result.success) {
      setNotification({ type: 'error', message: result.message });
    }
    setIsLoading(false);
  };

  const handleResend = async () => {
      if (resendTimer > 0 || !onResend) return;
      setNotification(null);
      const result = await onResend();
      if (result.success) {
          setNotification({ type: 'success', message: result.message });
          setResendTimer(30); // 30 seconds cooldown
      } else {
          setNotification({ type: 'error', message: result.message });
      }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center">
        <p className="text-gray-300">
          A verification code has been sent to your registered device. Please enter the code below for <span className="text-white font-medium">{email}</span>.
        </p>
      </div>
      {notification && <Notification type={notification.type} message={notification.message} />}
      
      <div className="flex justify-center space-x-2">
        {code.map((digit, index) => (
          <input
            key={index}
            ref={el => { inputsRef.current[index] = el }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={index === 0 ? handlePaste : undefined}
            className="w-12 h-14 text-center text-2xl font-semibold bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            disabled={isLoading}
            autoFocus={index === 0}
          />
        ))}
      </div>
      
      <Button type="submit" isLoading={isLoading}>
        Verify Code
      </Button>

      {onResend && (
          <div className="text-center mt-4">
              <button 
                type="button"
                onClick={handleResend}
                disabled={resendTimer > 0}
                className={`text-sm ${resendTimer > 0 ? 'text-gray-500 cursor-not-allowed' : 'text-purple-400 hover:text-purple-300'}`}
              >
                  {resendTimer > 0 ? `Resend code in ${resendTimer}s` : "Didn't receive code? Resend"}
              </button>
          </div>
      )}
    </form>
  );
};

export default MFAForm;
