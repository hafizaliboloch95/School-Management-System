import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import Notification from '../common/Notification';
import { AuthView } from '../../types';
import Icon from '../common/Icon';

interface LoginFormProps {
  onLogin: (email: string, pass: string, remember: boolean) => Promise<{ success: boolean; message: string; lockoutUntil?: number | null }>;
  onViewChange: (view: AuthView) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onViewChange }) => {
  const [email, setEmail] = useState('admin@school.com');
  const [password, setPassword] = useState('Password123!');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    let timer: number;
    if (lockoutTime) {
        const updateCountdown = () => {
            const now = Date.now();
            const remaining = Math.round((lockoutTime - now) / 1000);
            if (remaining > 0) {
                setCountdown(remaining);
            } else {
                setLockoutTime(null);
                setCountdown(0);
                setError('');
                clearInterval(timer);
            }
        };
        updateCountdown();
        timer = window.setInterval(updateCountdown, 1000);
    }
    return () => clearInterval(timer);
  }, [lockoutTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutTime) return;
    setIsLoading(true);
    setError('');
    const result = await onLogin(email, password, rememberMe);
    if (!result.success) {
      setError(result.message);
      if (result.lockoutUntil) {
        setLockoutTime(result.lockoutUntil);
      }
    }
    setIsLoading(false);
  };

  const lockoutMessage = (
    <div>
      <p className="font-bold">Account Locked</p>
      <p>Too many failed login attempts. Please try again in {countdown} seconds.</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Notification type="error" message={lockoutTime ? lockoutMessage : error} />
        <Input
          label="Email Address"
          id="email"
          type="email"
          icon="mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading || !!lockoutTime}
          placeholder="e.g., admin@school.com"
        />
        <Input
          label="Password"
          id="password"
          type="password"
          icon="lock"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading || !!lockoutTime}
          placeholder="••••••••"
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-500 rounded bg-gray-700"
              disabled={isLoading || !!lockoutTime}
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
              Remember me
            </label>
          </div>
          <div className="text-sm">
            <button
              type="button"
              onClick={() => onViewChange('forgot-password')}
              className="font-medium text-purple-400 hover:text-purple-300"
              disabled={isLoading || !!lockoutTime}
            >
              Forgot your password?
            </button>
          </div>
        </div>
        <Button type="submit" isLoading={isLoading} icon="arrow-right" disabled={isLoading || !!lockoutTime}>
          Sign In
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600" />
        </div>
        <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-800 text-gray-400">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="secondary" size="md" className="flex items-center justify-center !w-full" disabled={isLoading || !!lockoutTime}>
            <Icon name="google" className="w-5 h-5 mr-2" />
            Google
        </Button>
        <Button variant="secondary" size="md" className="flex items-center justify-center !w-full" disabled={isLoading || !!lockoutTime}>
            <Icon name="microsoft" className="w-5 h-5 mr-2" />
            Microsoft
        </Button>
      </div>

    </div>
  );
};

export default LoginForm;
