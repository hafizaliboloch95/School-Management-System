
import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import Notification from '../common/Notification';
import { AuthView } from '../../types';

interface ForgotPasswordFormProps {
  onForgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  onViewChange: (view: AuthView) => void;
}

const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onForgotPassword, onViewChange }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setError('');
    const result = await onForgotPassword(email);
    if (result.success) {
      setMessage(result.message);
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Notification type="success" message={message} />
      <Notification type="error" message={error} />
      
      {!message && (
        <Input
          label="Email Address"
          id="email"
          type="email"
          icon="mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
          placeholder="Enter your email"
        />
      )}
      
      {!message && (
        <Button type="submit" isLoading={isLoading}>
          Send Reset Link
        </Button>
      )}

      <div className="text-center">
        <button
          type="button"
          onClick={() => onViewChange('login')}
          className="font-medium text-purple-400 hover:text-purple-300"
        >
          Back to Sign In
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
