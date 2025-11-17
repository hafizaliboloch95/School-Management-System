
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import {
    Department,
    Designation,
    Staff,
    SalaryStructure,
    PayrollCycle,
    PayrollEntry,
    StaffLeave,
    StaffLeaveType,
    User,
    UserRole,
    UserStatus,
    EmploymentStatus,
    LeaveStatus,
} from '../types';

// --- MOCK DATABASE & DATA GENERATION ---

const departments: Department[] = [
    { id: 'dept-1', name: 'Teaching', code: 'TCH' },
    { id: 'dept-2', name: 'Administration', code: 'ADM' },
    { id: 'dept-3', name: 'Accounts', code: 'ACC' },
    { id: 'dept-4', name: 'IT Support', code: 'ITS' },
];

const designations: Designation[] = [
    { id: 'des-1', name: 'Principal', departmentId: 'dept-2', isTeachingStaff: true },
    { id: 'des-2', name: 'Senior Teacher', departmentId: 'dept-1', isTeachingStaff: true },
    { id: 'des-3', name: 'Junior Teacher', departmentId: 'dept-1', isTeachingStaff: true },
    { id: 'des-4', name: 'Accountant', departmentId: 'dept-3', isTeachingStaff: false },
    { id: 'des-5', name: 'IT Administrator', departmentId: 'dept-4', isTeachingStaff: false },
    { id: 'des-6', name: 'Clerk', departmentId: 'dept-2', isTeachingStaff: false },
];

const salaryStructures: SalaryStructure[] = [
    { id: 'ss-1', designationId: 'des-1', basicSalary: 120000, allowances: { hra: 48000, da: 24000, medical: 5000 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 15000 } } },
    { id: 'ss-2', designationId: 'des-2', basicSalary: 75000, allowances: { hra: 30000, da: 15000, medical: 2500 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 7000 } } },
    { id: 'ss-3', designationId: 'des-3', basicSalary: 50000, allowances: { hra: 20000, da: 10000, medical: 1500 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 3500 } } },
    { id: 'ss-4', designationId: 'des-4', basicSalary: 45000, allowances: { hra: 18000, da: 9000 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 3000 } } },
    { id: 'ss-5', designationId: 'des-5', basicSalary: 60000, allowances: { hra: 24000, da: 12000 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 5000 } } },
    { id: 'ss-6', designationId: 'des-6', basicSalary: 30000, allowances: { hra: 12000, da: 6000 }, deductions: { pf: { percentage: 12 }, tds: { fixed: 1500 } } },
];

const createMockUserForStaff = (id: string, role: UserRole): User => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${faker.number.int({ max: 99 })}`;
    return {
        id: `user-staff-${id}`,
        username: username,
        email: faker.internet.email({ firstName, lastName }),
        role,
        status: UserStatus.ACTIVE,
        lastLogin: faker.date.recent().toISOString(),
        failedLoginAttempts: 0,
        lockoutUntil: null,
        profile: {
            fullName: `${firstName} ${lastName}`,
            photoUrl: `https://i.pravatar.cc/150?u=staff-${id}`,
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            dateOfBirth: faker.date.birthdate().toISOString().split('T')[0],
        },
    };
};

const createMockStaff = (id: string, designation: Designation): Staff => {
    const user = createMockUserForStaff(id, UserRole.TEACHER); // Assuming all staff are at least teachers for now
    const joiningDate = faker.date.past({ years: 10 });
    return {
        id: `staff-${id}`,
        userId: user.id,
        user,
        employeeCode: `EMP-${joiningDate.getFullYear()}-${String(id).padStart(3, '0')}`,
        departmentId: designation.departmentId,
        departmentName: departments.find(d => d.id === designation.departmentId)!.name,
        designationId: designation.id,
        designationName: designation.name,
        joiningDate: joiningDate.toISOString().split('T')[0],
        status: EmploymentStatus.ACTIVE,
    };
};

const mockStaff: Staff[] = [
    createMockStaff('1', designations[0]),
    ...Array.from({ length: 5 }, (_, i) => createMockStaff(String(i + 2), designations[1])),
    ...Array.from({ length: 10 }, (_, i) => createMockStaff(String(i + 7), designations[2])),
    createMockStaff('17', designations[3]),
    createMockStaff('18', designations[4]),
    createMockStaff('19', designations[5]),
];

const leaveTypes: StaffLeaveType[] = [
    { id: 'lt-1', name: 'Casual Leave', totalDaysPerYear: 12 },
    { id: 'lt-2', name: 'Sick Leave', totalDaysPerYear: 10 },
    { id: 'lt-3', name: 'Earned Leave', totalDaysPerYear: 15 },
];

let mockLeaves: StaffLeave[] = [
    { id: 'sl-1', staffId: mockStaff[2].id, staff: mockStaff[2], leaveTypeId: 'lt-1', leaveTypeName: 'Casual Leave', fromDate: '2024-11-20', toDate: '2024-11-21', reason: 'Family function', status: LeaveStatus.PENDING },
    { id: 'sl-2', staffId: mockStaff[5].id, staff: mockStaff[5], leaveTypeId: 'lt-2', leaveTypeName: 'Sick Leave', fromDate: '2024-11-18', toDate: '2024-11-18', reason: 'Fever', status: LeaveStatus.PENDING },
];

const payrollCycles: PayrollCycle[] = [
    { id: 'pc-1', name: 'November 2024', month: 11, year: 2024, status: 'draft' },
    { id: 'pc-2', name: 'October 2024', month: 10, year: 2024, status: 'paid' },
];

let mockPayrollEntries: PayrollEntry[] = [];

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStaffDirectory = async (): Promise<Staff[]> => {
    await delay(600);
    return JSON.parse(JSON.stringify(mockStaff));
};

export const getPayrollCycles = async (): Promise<PayrollCycle[]> => {
    await delay(200);
    return JSON.parse(JSON.stringify(payrollCycles));
};

export const runPayroll = async (cycleId: string): Promise<PayrollEntry[]> => {
    await delay(1500);
    const cycle = payrollCycles.find(c => c.id === cycleId);
    if (!cycle) throw new Error('Payroll cycle not found');

    const entries: PayrollEntry[] = [];
    const workingDaysInMonth = 26; // Mock value as per spec

    for (const staff of mockStaff.filter(s => s.status === EmploymentStatus.ACTIVE)) {
        const structure = salaryStructures.find(ss => ss.designationId === staff.designationId);
        if (!structure) continue;

        // Simulate attendance
        const presentDays = faker.number.int({ min: workingDaysInMonth - 5, max: workingDaysInMonth });
        
        // Calculate earned basic salary based on attendance
        const basicPerDay = structure.basicSalary / workingDaysInMonth;
        const earnedBasic = basicPerDay * presentDays;

        // Prorate allowances based on attendance
        const allowancesBreakdown: Record<string, number> = {};
        Object.entries(structure.allowances).forEach(([key, value]) => {
            allowancesBreakdown[key] = (value / workingDaysInMonth) * presentDays;
        });
        const totalAllowances = Object.values(allowancesBreakdown).reduce((sum, val) => sum + val, 0);
        
        const grossSalary = earnedBasic + totalAllowances;
        
        // Calculate deductions
        const deductionsBreakdown: Record<string, number> = {};
        let totalDeductions = 0;
        Object.entries(structure.deductions).forEach(([key, value]) => {
            let amount = 0;
            if (value.percentage) {
                // PF is usually on the full basic, not earned basic. Let's assume that for realism.
                amount = (structure.basicSalary * value.percentage) / 100;
            } else if (value.fixed) {
                amount = value.fixed;
            }
            deductionsBreakdown[key] = amount;
            totalDeductions += amount;
        });
        
        const netSalary = grossSalary - totalDeductions;

        entries.push({
            id: `pe-${cycle.id}-${staff.id}`,
            payrollCycleId: cycle.id,
            staffId: staff.id,
            staff: staff,
            workingDays: workingDaysInMonth,
            presentDays: presentDays,
            basicSalary: earnedBasic,
            allowancesBreakdown,
            totalAllowances,
            grossSalary,
            deductionsBreakdown,
            totalDeductions,
            netSalary,
        });
    }

    mockPayrollEntries = entries;
    const cycleIndex = payrollCycles.findIndex(c => c.id === cycleId);
    if(cycleIndex > -1) payrollCycles[cycleIndex].status = 'calculated';

    return JSON.parse(JSON.stringify(entries));
};


export const getLeaveApplications = async (): Promise<StaffLeave[]> => {
    await delay(500);
    return JSON.parse(JSON.stringify(mockLeaves.filter(l => l.status === LeaveStatus.PENDING)));
};

export const approveLeave = async (leaveId: string): Promise<{ success: boolean }> => {
    await delay(400);
    const index = mockLeaves.findIndex(l => l.id === leaveId);
    if (index > -1) {
        mockLeaves[index].status = LeaveStatus.APPROVED;
        return { success: true };
    }
    return { success: false };
};

export const rejectLeave = async (leaveId: string): Promise<{ success: boolean }> => {
    await delay(400);
    const index = mockLeaves.findIndex(l => l.id === leaveId);
    if (index > -1) {
        mockLeaves[index].status = LeaveStatus.REJECTED;
        return { success: true };
    }
    return { success: false };
};
