/**
 * @jest-environment node
 */
import * as authService from './authService';
import { User, UserRole, UserStatus } from '../types';
import { describe, beforeEach, it, expect } from '@jest/globals';

describe('authService extended tests', () => {
  beforeEach(() => {
    authService._resetMockUsersForTesting();
    // Clear any stored sessions
    if (typeof localStorage !== 'undefined') localStorage.clear();
    if (typeof sessionStorage !== 'undefined') sessionStorage.clear();
  });

  // MFA Verification Tests
  describe('MFA Verification', () => {
    const mfaUser: User = {
      id: '2',
      username: 'schooladmin',
      email: 'admin@school.com',
      role: UserRole.SCHOOL_ADMIN,
      status: UserStatus.ACTIVE,
      lastLogin: null,
      failedLoginAttempts: 0,
      lockoutUntil: null,
      profile: { fullName: 'Alice Admin', photoUrl: '', phone: '', address: '', dateOfBirth: '' },
      isMfaEnabled: true,
    };

    it('should successfully verify MFA with a correct code', async () => {
      const result = await authService.verifyMfa(mfaUser, '123456', false);
      expect(result.success).toBe(true);
      expect(result.message).toBe('Verification successful!');
      expect(result.session).toBeDefined();
    });

    it('should fail MFA verification with an incorrect code', async () => {
      const result = await authService.verifyMfa(mfaUser, '654321', false);
      expect(result.success).toBe(false);
      expect(result.message).toBe('Invalid verification code.');
      expect(result.session).toBeUndefined();
    });
  });

  // Password Reset Tests
  describe('Password Reset', () => {
    it('should return success for a password reset request', async () => {
      const result = await authService.forgotPassword('parent@school.com');
      expect(result.success).toBe(true);
      expect(result.message).toContain('a password reset link has been sent');
    });

    it('should return success even for a non-existent email', async () => {
      const result = await authService.forgotPassword('no-reply@school.com');
      expect(result.success).toBe(true);
      expect(result.message).toContain('a password reset link has been sent');
    });

    it('should successfully reset password with a valid token', async () => {
      const result = await authService.resetPassword('newPassword123!', 'mock-reset-token-4');
      expect(result.success).toBe(true);
      expect(result.message).toContain('password has been successfully reset');
    });

    it('should fail to reset password with an invalid token', async () => {
      const result = await authService.resetPassword('newPassword123!', 'invalid-token');
      expect(result.success).toBe(false);
      expect(result.message).toContain('Invalid or expired reset token');
    });
  });

  // Session Management Tests
  describe('Session Management', () => {
    it('should handle logout correctly', () => {
      // Mock that a session exists
      sessionStorage.setItem('session', JSON.stringify({ user: {}, session: {} }));
      authService.logout();
      expect(sessionStorage.getItem('session')).toBeNull();
    });

    it('should verify a valid token and return user/session', async () => {
        // First login to create a session
        const loginResult = await authService.login('parent@school.com', 'Password123!', false);
        expect(loginResult.success).toBe(true);

        // Manually set session in storage for test predictability
        const sessionData = { user: loginResult.user, session: loginResult.session };
        sessionStorage.setItem('session', JSON.stringify(sessionData));

        const { user, session } = await authService.verifyToken();
        expect(user).toBeDefined();
        expect(session).toBeDefined();
        expect(user?.email).toBe('parent@school.com');
    });

    it('should return null for an expired token', async () => {
        const expiredSession = {
            token: 'expired-token',
            expiresAt: Date.now() - 1000,
        };
        sessionStorage.setItem('session', JSON.stringify({ user: { id: '4' }, session: expiredSession }));

        const { user, session } = await authService.verifyToken();
        expect(user).toBeNull();
        expect(session).toBeNull();
    });

    it('should successfully refresh a token', async () => {
        // Login to establish a session
        await authService.login('parent@school.com', 'Password123!', false);

        const { session: newSession } = await authService.refreshToken();
        expect(newSession).toBeDefined();
        expect(newSession?.token).not.toBeNull();
    });
  });
});
