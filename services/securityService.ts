
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { ActiveSession, AuditLogEntry, UserRole } from '../types';
import { delay } from '../utils/delay';

let mockSessions: ActiveSession[] = [];
let mockLogs: AuditLogEntry[] = [];

const populateInitialData = () => {
    if (mockSessions.length > 0) return;

    // 1. Create mock sessions
    for (let i = 0; i < 7; i++) {
        const user = {
            name: faker.person.fullName(),
            role: faker.helpers.objectValue(UserRole),
        };
        mockSessions.push({
            id: `session-${i}`,
            userId: `user-${i}`,
            user,
            ipAddress: faker.internet.ip(),
            device: `${faker.helpers.arrayElement(['Chrome', 'Firefox', 'Safari'])} on ${faker.helpers.arrayElement(['Windows', 'macOS', 'Linux'])}`,
            location: `${faker.location.city()}, ${faker.location.country()}`,
            loginTime: faker.date.recent({ days: 2 }).toISOString(),
        });
    }
    
    // 2. Create mock audit logs
    const actions = [
        'User Login', 'Fee Payment Processed', 'Student Registered', 'Exam Schedule Created', 'Library Book Issued', 'User Logout', 'Report Generated'
    ];
    for (let i = 0; i < 50; i++) {
        const user = {
            name: faker.person.fullName(),
            role: faker.helpers.objectValue(UserRole),
        };
        const action = faker.helpers.arrayElement(actions);
        mockLogs.push({
            id: `log-${i}`,
            timestamp: faker.date.recent({ days: 7 }).toISOString(),
            user,
            action,
            details: `User ${user.name} performed action: ${action}.`,
        });
    }
    mockLogs.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

export const getActiveSessions = async (currentUserId?: string): Promise<ActiveSession[]> => {
    populateInitialData();
    await delay(500);
    
    let sessions = JSON.parse(JSON.stringify(mockSessions));

    if (currentUserId) {
        // Mocking a current session for the logged-in user if not already present
        const hasCurrent = sessions.some((s: ActiveSession) => s.userId === currentUserId);
        if (!hasCurrent) {
             const mySession: ActiveSession = {
                id: 'session-current',
                userId: currentUserId,
                user: {
                    name: 'You',
                    role: UserRole.SCHOOL_ADMIN
                },
                ipAddress: '127.0.0.1',
                device: 'Chrome on Windows (Current Session)',
                location: 'Localhost',
                loginTime: new Date().toISOString(),
                isCurrent: true
            };
            sessions.unshift(mySession);
        }
    }
    
    return sessions;
};

export const terminateSession = async (sessionId: string): Promise<{ success: boolean }> => {
    await delay(300);
    mockSessions = mockSessions.filter(s => s.id !== sessionId);
    return { success: true };
};

export const getAuditLogs = async (page: number, limit: number): Promise<{ logs: AuditLogEntry[], total: number }> => {
    populateInitialData();
    await delay(700);
    const total = mockLogs.length;
    const paginatedLogs = mockLogs.slice((page - 1) * limit, page * limit);
    return { logs: paginatedLogs, total };
};
