
import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import Notification from '../common/Notification';
import { AuthView } from '../../types';

interface ResetPasswordFormProps {
  onResetPassword: (password: string, token: string) => Promise<{ success: boolean; message: string }>;
  onViewChange: (view: AuthView) => void;
  token: string;
}

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({ onResetPassword, onViewChange, token }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [strength, setStrength] = useState({ score: 0, text: '' });

  useEffect(() => {
    let score = 0;
    let text = '';
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        text = 'Very Weak';
        break;
      case 2:
        text = 'Weak';
        break;
      case 3:
        text = 'Medium';
        break;
      case 4:
        text = 'Strong';
        break;
      case 5:
        text = 'Very Strong';
        break;
      default:
        text = '';
    }
    setStrength({ score, text });
  }, [password]);

  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (strength.score < 3) {
      setError("Password is not strong enough.");
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');
    const result = await onResetPassword(password, token);
    if (result.success) {
      setSuccess(result.message);
      setTimeout(() => onViewChange('login'), 3000);
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Notification type="success" message={success} />
      <Notification type="error" message={error} />
      
      <Input
        label="New Password"
        id="password"
        type="password"
        icon="lock"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        disabled={isLoading || !!success}
      />

      {password.length > 0 && (
        <div className="w-full">
            <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-gray-400">Password Strength</span>
                <span className="font-semibold text-white">{strength.text}</span>
            </div>
          <div className="w-full bg-gray-700 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full ${strength.score > 0 ? strengthColors[strength.score-1] : ''} transition-all duration-300`}
              style={{ width: `${strength.score * 20}%` }}
            ></div>
          </div>
          <ul className="text-xs text-gray-400 mt-2 list-disc pl-4 space-y-1">
            <li>Minimum 8 characters</li>
            <li>Uppercase & lowercase letters</li>
            <li>At least one number</li>
            <li>At least one special character</li>
          </ul>
        </div>
      )}

      <Input
        label="Confirm New Password"
        id="confirm-password"
        type="password"
        icon="lock"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        disabled={isLoading || !!success}
      />
      
      <div className="pt-2">
        <Button type="submit" isLoading={isLoading} disabled={isLoading || !!success}>
          Reset Password
        </Button>
      </div>

      {success && (
        <div className="text-center mt-4">
          <button
            type="button"
            onClick={() => onViewChange('login')}
            className="font-medium text-purple-400 hover:text-purple-300"
          >
            Back to Sign In
          </button>
        </div>
      )}
    </form>
  );
};

export default ResetPasswordForm;
