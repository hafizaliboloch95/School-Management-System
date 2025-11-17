
import React, { useState, useEffect, useCallback } from 'react';
import { AuthView, User, SessionInfo, UserStatus } from './types';
import * as authService from './services/authService';
import AuthCard from './components/auth/AuthCard';
import LoginForm from './components/auth/LoginForm';
import ForgotPasswordForm from './components/auth/ForgotPasswordForm';
import ResetPasswordForm from './components/auth/ResetPasswordForm';
import Dashboard from './components/dashboard/Dashboard';
import SessionTimeoutModal from './components/modals/SessionTimeoutModal';

const SESSION_WARNING_TIME = 2 * 60 * 1000; // 2 minutes in milliseconds

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [authView, setAuthView] = useState<AuthView>('login');
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isTimeoutModalOpen, setIsTimeoutModalOpen] = useState(false);
  const [sessionCountdown, setSessionCountdown] = useState(0);

  const handleLogout = useCallback(() => {
    authService.logout();
    setUser(null);
    setSession(null);
    setIsTimeoutModalOpen(false);
    setAuthView('login');
  }, []);

  const handleStayLoggedIn = async () => {
    try {
      const { session: newSession } = await authService.refreshToken();
      if (newSession) {
        setSession(newSession);
        setIsTimeoutModalOpen(false);
        console.log('Session refreshed');
      } else {
        handleLogout();
      }
    } catch (error) {
      console.error('Failed to refresh token', error);
      handleLogout();
    }
  };

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { user, session } = await authService.verifyToken();
        if (user && session) {
          setUser(user);
          setSession(session);
        }
      } catch (error) {
        console.info('No active session found.');
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const view = urlParams.get('view');
    if (view === 'reset-password' && token) {
      setResetToken(token);
      setAuthView('reset-password');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    let interval: number;
    if (session) {
      interval = window.setInterval(() => {
        const timeRemaining = session.expiresAt - Date.now();
        if (timeRemaining <= 0) {
          handleLogout();
        } else if (timeRemaining <= SESSION_WARNING_TIME) {
          setSessionCountdown(Math.round(timeRemaining / 1000));
          setIsTimeoutModalOpen(true);
        } else {
          setIsTimeoutModalOpen(false);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [session, handleLogout]);

  const handleLogin = async (email: string, pass: string, remember: boolean) => {
    const result = await authService.login(email, pass, remember);
    if (result.success && result.user && result.session) {
      setUser(result.user);
      setSession(result.session);
    }
    return { success: result.success, message: result.message, lockoutUntil: result.lockoutUntil };
  };

  const renderAuthView = () => {
    switch (authView) {
      case 'login':
        return (
          <AuthCard title="Member Login">
            <LoginForm onLogin={handleLogin} onViewChange={setAuthView} />
          </AuthCard>
        );
      case 'forgot-password':
        return (
          <AuthCard title="Forgot Password">
            <ForgotPasswordForm onForgotPassword={authService.forgotPassword} onViewChange={setAuthView} />
          </AuthCard>
        );
      case 'reset-password':
        if (!resetToken) {
          // Handle case where token is missing
          setAuthView('login');
          return null;
        }
        return (
          <AuthCard title="Reset Your Password">
            <ResetPasswordForm onResetPassword={authService.resetPassword} onViewChange={setAuthView} token={resetToken} />
          </AuthCard>
        );
      default:
        return null;
    }
  };
  
  if (isLoading) {
      return (
          <div className="min-h-screen w-full flex items-center justify-center bg-gray-900">
              <div className="text-white text-xl">Loading...</div>
          </div>
      );
  }

  return (
    <main>
      <SessionTimeoutModal
        isOpen={isTimeoutModalOpen}
        countdown={sessionCountdown}
        onStay={handleStayLoggedIn}
        onLogout={handleLogout}
      />
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800">
           {renderAuthView()}
        </div>
      )}
    </main>
  );
};

export default App;
