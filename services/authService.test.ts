/**
 * @jest-environment node
 */
import * as authService from './authService';
import { UserStatus } from '../types';
// FIX: Import test functions to resolve TypeScript errors.
import { describe, beforeEach, it, expect } from '@jest/globals';

describe('authService', () => {
  beforeEach(() => {
    authService._resetMockUsersForTesting();
  });

  it('should login successfully with correct credentials', async () => {
    const result = await authService.login('admin@school.com', 'Password123!', false);
    expect(result.success).toBe(true);
    expect(result.message).toBe('MFA required.');
    expect(result.user).toBeDefined();
  });

  it('should fail login with incorrect password', async () => {
    const result = await authService.login('admin@school.com', 'wrongpassword', false);
    expect(result.success).toBe(false);
    expect(result.message).toBe('Invalid email or password.');
    expect(result.user).toBeUndefined();
    expect(result.session).toBeUndefined();
  });

  it('should lock the account after 5 failed attempts', async () => {
    // A different user for this test to avoid conflicts
    const testEmail = 'parent@school.com';
    
    // 4 failed attempts
    for (let i = 0; i < 4; i++) {
      await authService.login(testEmail, 'wrong', false);
    }
    
    // 5th failed attempt
    const result = await authService.login(testEmail, 'wrong', false);
    
    expect(result.success).toBe(false);
    expect(result.message).toContain('Too many failed login attempts');
    expect(result.lockoutUntil).toBeDefined();

    // 6th attempt should show locked message, even with correct password
    const lockedResult = await authService.login(testEmail, 'Password123!', false);
    expect(lockedResult.success).toBe(false);
    expect(lockedResult.message).toBe('Account is locked.');
  });
});

// Note: This is a test file for demonstration. The test runner environment (Jest) is not set up here.