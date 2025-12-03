
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { 
    Student, 
    Section, 
    AttendanceRecord, 
    AttendanceStatus, 
    LeaveApplication, 
    LeaveStatus, 
    LeaveType,
    AttendanceAnalyticsData
} from '../types';
import * as academicService from './academicService';
import * as studentService from './studentService';


// --- MOCK DATABASE & DATA GENERATION ---

let mockAttendance: Record<string, AttendanceRecord[]> = {}; // Key: `sectionId-date`
let mockLeaves: LeaveApplication[] = [];

const populateInitialData = async () => {
    if (Object.keys(mockAttendance).length > 0) return; // Already populated

    const classes = await academicService.getClasses();
    const allStudents = (await studentService.getStudents(1, 200)).students;
    
    classes.forEach(cls => {
        cls.sections.forEach(sec => {
            sec.students = allStudents.filter(s => s.sectionId === sec.id);
        });
    });

    // Generate historical attendance data for the last 30 days
    for (let i = 0; i < 30; i++) {
        const date = faker.date.recent({ days: 30-i });
        const dateStr = date.toISOString().split('T')[0];
        
        classes.forEach(cls => {
            cls.sections.forEach(sec => {
                const key = `${sec.id}-${dateStr}`;
                if (!mockAttendance[key]) {
                    mockAttendance[key] = sec.students!.map(student => ({
                        studentId: student.studentId,
                        status: faker.helpers.weightedArrayElement([
                            { weight: 85, value: AttendanceStatus.PRESENT },
                            { weight: 10, value: AttendanceStatus.ABSENT },
                            { weight: 4, value: AttendanceStatus.LATE },
                            { weight: 1, value: AttendanceStatus.HALF_DAY },
                        ]),
                        remarks: '',
                    }));
                }
            });
        });
    }

    // Generate mock leave applications
    for (let i = 0; i < 10; i++) {
        const student = faker.helpers.arrayElement(allStudents);
        mockLeaves.push({
            id: `leave-${i + 1}`,
            studentId: student.studentId,
            studentName: student.user.profile.fullName,
            studentPhoto: student.user.profile.photoUrl,
            className: `${student.className}-${student.sectionName}`,
            leaveType: faker.helpers.objectValue(LeaveType),
            fromDate: faker.date.recent({days: 5}).toISOString().split('T')[0],
            toDate: faker.date.recent({days: 2}).toISOString().split('T')[0],
            reason: faker.lorem.sentence(),
            status: faker.helpers.objectValue(LeaveStatus),
            appliedAt: faker.date.recent().toISOString(),
        });
    }
};

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getAttendanceForClass = async (sectionId: string, date: string): Promise<{students: Student[], attendance: AttendanceRecord[]}> => {
    await populateInitialData();
    await delay(500);
    const allStudents = (await studentService.getStudents(1, 200, { classId: sectionId.split('-')[1] })).students;
    const sectionStudents = allStudents.filter(s => s.sectionId === sectionId);
    
    const key = `${sectionId}-${date}`;
    const attendanceData = mockAttendance[key] || sectionStudents.map(s => ({ studentId: s.studentId, status: AttendanceStatus.PRESENT }));

    return { students: sectionStudents, attendance: attendanceData };
};

export const markAttendance = async (sectionId: string, date: string, attendanceData: AttendanceRecord[]): Promise<{success: boolean}> => {
    await delay(800);
    const key = `${sectionId}-${date}`;
    mockAttendance[key] = attendanceData;
    console.log(`Attendance marked for ${key}`, attendanceData);
    return { success: true };
};

export const getStudentAttendanceHistory = async (studentId: string): Promise<(AttendanceRecord & { date: string })[]> => {
    await populateInitialData();
    await delay(600);
    const history: (AttendanceRecord & { date: string })[] = [];
    
    Object.keys(mockAttendance).forEach(key => {
        // key format is usually sectionId-YYYY-MM-DD. 
        // We extract the date which is the last 10 characters.
        const dateStr = key.slice(-10); 
        const records = mockAttendance[key];
        const studentRecord = records.find(r => r.studentId === studentId);
        
        if (studentRecord) {
            history.push({ ...studentRecord, date: dateStr });
        }
    });
    
    return history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getLeaveApplications = async (): Promise<LeaveApplication[]> => {
    await populateInitialData();
    await delay(600);
    return JSON.parse(JSON.stringify(mockLeaves.filter(l => l.status === LeaveStatus.PENDING)));
};

export const approveLeave = async (leaveId: string): Promise<{success: boolean}> => {
    await delay(400);
    const index = mockLeaves.findIndex(l => l.id === leaveId);
    if (index > -1) {
        mockLeaves[index].status = LeaveStatus.APPROVED;
        return { success: true };
    }
    return { success: false };
};

export const rejectLeave = async (leaveId: string): Promise<{success: boolean}> => {
    await delay(400);
    const index = mockLeaves.findIndex(l => l.id === leaveId);
    if (index > -1) {
        mockLeaves[index].status = LeaveStatus.REJECTED;
        return { success: true };
    }
    return { success: false };
};

export const getAttendanceAnalytics = async (): Promise<AttendanceAnalyticsData> => {
    await populateInitialData();
    await delay(1200);

    const allStudents = (await studentService.getStudents(1, 200)).students;
    const totalStudents = allStudents.length;
    let totalPresentToday = 0;
    
    const todayStr = new Date().toISOString().split('T')[0];
    Object.keys(mockAttendance).forEach(key => {
        if(key.endsWith(todayStr)) {
            totalPresentToday += mockAttendance[key].filter(a => a.status === AttendanceStatus.PRESENT || a.status === AttendanceStatus.LATE || a.status === AttendanceStatus.HALF_DAY).length;
        }
    });

    const studentStats: Record<string, { present: number, absent: number, total: number }> = {};
    allStudents.forEach(s => studentStats[s.studentId] = { present: 0, absent: 0, total: 0 });

    Object.values(mockAttendance).forEach(records => {
        records.forEach(record => {
            if (studentStats[record.studentId]) {
                studentStats[record.studentId].total++;
                if (record.status === AttendanceStatus.PRESENT || record.status === AttendanceStatus.LATE || record.status === AttendanceStatus.HALF_DAY) {
                    studentStats[record.studentId].present++;
                } else if (record.status === AttendanceStatus.ABSENT) {
                    studentStats[record.studentId].absent++;
                }
            }
        });
    });

    const defaulterList = allStudents.map(student => {
        const stats = studentStats[student.studentId];
        const percentage = stats.total > 0 ? (stats.present / stats.total) * 100 : 100;
        return {
            studentId: student.studentId,
            name: student.user.profile.fullName,
            className: `${student.className}-${student.sectionName}`,
            photoUrl: student.user.profile.photoUrl,
            percentage: Math.round(percentage),
            absentDays: stats.absent,
        };
    }).filter(s => s.percentage < 75).sort((a,b) => a.percentage - b.percentage);
    
    return {
        todayPercentage: totalStudents > 0 ? Math.round((totalPresentToday / totalStudents) * 100) : 0,
        monthlyAverage: 92, // mock value
        defaultersCount: defaulterList.length,
        pendingLeaves: mockLeaves.filter(l => l.status === LeaveStatus.PENDING).length,
        defaulterList,
    };
};
