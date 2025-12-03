
import { User, SessionInfo, UserRole, UserStatus } from '../types';

// --- MOCK DATABASE ---
const getInitialMockUsers = (): User[] => [
  {
    id: '1',
    username: 'superadmin',
    email: 'super@school.com',
    role: UserRole.SUPER_ADMIN,
    status: UserStatus.ACTIVE,
    lastLogin: null,
    failedLoginAttempts: 0,
    lockoutUntil: null,
    profile: {
      fullName: 'Super Admin',
      photoUrl: 'https://i.pravatar.cc/150?u=superadmin',
      phone: '123-456-7890',
      address: '123 Admin Lane, System City',
      dateOfBirth: '1990-01-01',
    },
    isMfaEnabled: true,
  },
  {
    id: '2',
    username: 'schooladmin',
    email: 'admin@school.com',
    role: UserRole.SCHOOL_ADMIN,
    status: UserStatus.ACTIVE,
    lastLogin: null,
    failedLoginAttempts: 0,
    lockoutUntil: null,
    profile: {
      fullName: 'Alice Admin',
      photoUrl: 'https://i.pravatar.cc/150?u=schooladmin',
      phone: '111-222-3333',
      address: '456 Principal Rd, Schoolville',
      dateOfBirth: '1985-05-15',
    },
    isMfaEnabled: true,
  },
  {
    id: '3',
    username: 'teacher_locked',
    email: 'teacher@school.com',
    role: UserRole.TEACHER,
    status: UserStatus.LOCKED,
    lastLogin: null,
    failedLoginAttempts: 5,
    lockoutUntil: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    profile: {
      fullName: 'Bob Teacher',
      photoUrl: 'https://i.pravatar.cc/150?u=teacher',
      phone: '444-555-6666',
      address: '789 Classroom Ave, Learnburg',
      dateOfBirth: '1992-08-20',
    },
  },
  {
    id: '4',
    username: 'parent',
    email: 'parent@school.com',
    role: UserRole.PARENT,
    status: UserStatus.ACTIVE,
    lastLogin: null,
    failedLoginAttempts: 0,
    lockoutUntil: null,
    profile: {
      fullName: 'Charles Parent',
      photoUrl: 'https://i.pravatar.cc/150?u=parent',
      phone: '777-888-9999',
      address: '101 Home Street, Family Town',
      dateOfBirth: '1980-10-25',
      children: [
        { id: 'stu-1', name: 'Emily Parent', class: 'Grade 10-A' },
        { id: 'stu-25', name: 'David Parent', class: 'Grade 11-B' },
      ],
    },
  },
  {
    id: '5',
    username: 'active_teacher',
    email: 'sarah@school.com',
    role: UserRole.TEACHER,
    status: UserStatus.ACTIVE,
    lastLogin: null,
    failedLoginAttempts: 0,
    lockoutUntil: null,
    profile: {
      fullName: 'Sarah Teacher',
      photoUrl: 'https://i.pravatar.cc/150?u=sarah',
      phone: '555-010-2020',
      address: 'Faculty Block B, Campus',
      dateOfBirth: '1988-04-12',
    },
    isMfaEnabled: true,
  },
];

let mockUsers: User[] = getInitialMockUsers();

const MOCK_PASSWORD = 'Password123!';
const MOCK_MFA_CODE = '123456';
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// --- UTILITY FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const createSession = (user: User, remember: boolean): SessionInfo => {
  const expiresAt = Date.now() + SESSION_DURATION;
  const session: SessionInfo = {
    token: `mock_jwt_token_${user.id}_${Date.now()}`,
    refreshToken: `mock_refresh_token_${user.id}_${Date.now()}`,
    expiresAt,
    ipAddress: '127.0.0.1',
    userAgent: 'MockBrowser/1.0',
  };
  
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem('session', JSON.stringify({ user: { ...user }, session }));

  return session;
};

// --- API FUNCTIONS ---

export const login = async (
    email: string, 
    pass: string, 
    remember: boolean
): Promise<{ 
    success: boolean; 
    message: string; 
    user?: User; 
    session?: SessionInfo; 
    lockoutUntil?: number | null;
    mfaRequired?: boolean;
}> => {
  await delay(1000);

  const userIndex = mockUsers.findIndex(u => u.email === email);
  if (userIndex === -1) {
    return { success: false, message: 'Invalid email or password.' };
  }
  
  const user = mockUsers[userIndex];

  if (user.lockoutUntil && new Date(user.lockoutUntil) > new Date()) {
    return { success: false, message: 'Account is locked.', lockoutUntil: new Date(user.lockoutUntil).getTime() };
  }
  
  if (pass !== MOCK_PASSWORD) {
    user.failedLoginAttempts++;
    if (user.failedLoginAttempts >= MAX_LOGIN_ATTEMPTS) {
      user.status = UserStatus.LOCKED;
      user.lockoutUntil = new Date(Date.now() + LOCKOUT_DURATION).toISOString();
      mockUsers[userIndex] = user;
      return { success: false, message: 'Too many failed login attempts. Your account is locked.', lockoutUntil: new Date(user.lockoutUntil).getTime() };
    }
    mockUsers[userIndex] = user;
    return { success: false, message: 'Invalid email or password.' };
  }

  // Password is correct, reset attempts
  user.failedLoginAttempts = 0;
  user.lockoutUntil = null;
  user.status = UserStatus.ACTIVE;
  mockUsers[userIndex] = user;

  // Check for MFA
  if (user.isMfaEnabled) {
    return { success: true, message: 'MFA required.', mfaRequired: true, user };
  }
  
  user.lastLogin = new Date().toISOString();
  mockUsers[userIndex] = user;
  const session = createSession(user, remember);

  return { success: true, message: 'Login successful!', user, session };
};


export const verifyMfa = async (user: User, code: string, remember: boolean): Promise<{ success: boolean; message: string; session?: SessionInfo }> => {
    await delay(500);
    if (code !== MOCK_MFA_CODE) {
        return { success: false, message: "Invalid verification code." };
    }
    
    const userIndex = mockUsers.findIndex(u => u.id === user.id);
    if(userIndex > -1){
        mockUsers[userIndex].lastLogin = new Date().toISOString();
    }
    
    const session = createSession(user, remember);
    return { success: true, message: "Verification successful!", session };
};

export const resendMfaCode = async (email: string): Promise<{ success: boolean; message: string }> => {
    await delay(1000);
    console.log(`MFA code resent to ${email}: ${MOCK_MFA_CODE}`);
    return { success: true, message: "Verification code has been resent." };
};

export const logout = (): void => {
  localStorage.removeItem('session');
  sessionStorage.removeItem('session');
  console.log('User logged out');
};

export const verifyToken = async (): Promise<{ user: User | null; session: SessionInfo | null }> => {
    await delay(500);
    const sessionStr = localStorage.getItem('session') || sessionStorage.getItem('session');
    if (!sessionStr) {
        return { user: null, session: null };
    }
    try {
        const { user, session } = JSON.parse(sessionStr);
        if (session.expiresAt < Date.now()) {
            logout();
            return { user: null, session: null };
        }
        return { user, session };
    } catch (e) {
        logout(); // Clear corrupted session data
        return { user: null, session: null };
    }
};

export const refreshToken = async (): Promise<{ session: SessionInfo | null }> => {
    await delay(500);
    const { user } = await verifyToken(); 
    if (!user) {
        return { session: null };
    }
    const remember = !!localStorage.getItem('session');
    const newSession = createSession(user, remember);
    return { session: newSession };
};

export const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    await delay(1000);
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
        return { success: true, message: "If an account with this email exists, a password reset link has been sent." };
    }
    console.log(`Password reset link for ${email}: /?view=reset-password&token=mock-reset-token-${user.id}`);
    return { success: true, message: "If an account with this email exists, a password reset link has been sent." };
};

export const resetPassword = async (password: string, token: string): Promise<{ success: boolean; message: string }> => {
    await delay(1000);
    if (!token.startsWith('mock-reset-token-')) {
        return { success: false, message: "Invalid or expired reset token." };
    }
    console.log(`Password has been reset with token: ${token}`);
    return { success: true, message: "Your password has been successfully reset! You will be redirected to the login page." };
};

// --- Test Utilities ---
export const _resetMockUsersForTesting = () => {
    mockUsers = getInitialMockUsers();
};
