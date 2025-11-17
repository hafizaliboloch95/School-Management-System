
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { 
    AcademicYear, 
    ClassInfo, 
    Section, 
    Subject, 
    User,
    UserRole, 
    UserStatus, 
    TimetablePeriod,
    TimetableEntry,
    TeacherAssignment
} from '../types';

// --- MOCK DATA GENERATION ---

const createMockTeacher = (id: string): User => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${faker.number.int({ max: 99 })}`;
    return {
        id: `teacher-${id}`,
        username: username,
        email: faker.internet.email({ firstName, lastName }),
        role: UserRole.TEACHER,
        status: UserStatus.ACTIVE,
        lastLogin: faker.date.recent().toISOString(),
        failedLoginAttempts: 0,
        lockoutUntil: null,
        profile: {
            fullName: `${firstName} ${lastName}`,
            photoUrl: `https://i.pravatar.cc/150?u=teacher-${id}`,
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            dateOfBirth: faker.date.birthdate().toISOString().split('T')[0],
        },
    };
};

const teachers = Array.from({ length: 20 }, (_, i) => createMockTeacher(String(i + 1)));

const subjects: Subject[] = [
    { id: 'subj-1', subjectName: 'Mathematics', subjectCode: 'MATH101', subjectType: 'core', color: 'bg-blue-500/20 border-blue-500' },
    { id: 'subj-2', subjectName: 'Physics', subjectCode: 'PHY101', subjectType: 'core', color: 'bg-indigo-500/20 border-indigo-500' },
    { id: 'subj-3', subjectName: 'Chemistry', subjectCode: 'CHEM101', subjectType: 'core', color: 'bg-purple-500/20 border-purple-500' },
    { id: 'subj-4', subjectName: 'Biology', subjectCode: 'BIO101', subjectType: 'core', color: 'bg-green-500/20 border-green-500' },
    { id: 'subj-5', subjectName: 'English', subjectCode: 'ENG101', subjectType: 'core', color: 'bg-pink-500/20 border-pink-500' },
    { id: 'subj-6', subjectName: 'History', subjectCode: 'HIST101', subjectType: 'elective', color: 'bg-yellow-500/20 border-yellow-500' },
    { id: 'subj-7', subjectName: 'Art', subjectCode: 'ART101', subjectType: 'co-curricular', color: 'bg-orange-500/20 border-orange-500' },
    { id: 'subj-8', subjectName: 'Music', subjectCode: 'MUS101', subjectType: 'co-curricular', color: 'bg-red-500/20 border-red-500' },
];

const classes: ClassInfo[] = [
    {
        id: 'cls-10', className: 'Grade 10', numericValue: 10, capacity: 120, classTeacherId: teachers[0].id, classTeacherName: teachers[0].profile.fullName,
        sections: [
            { id: 'sec-10a', classId: 'cls-10', sectionName: 'A', capacity: 40, roomNumber: '101' },
            { id: 'sec-10b', classId: 'cls-10', sectionName: 'B', capacity: 40, roomNumber: '102' },
        ],
        subjects: [
            { subjectId: 'subj-1', periodsPerWeek: 5 }, { subjectId: 'subj-2', periodsPerWeek: 4 },
            { subjectId: 'subj-3', periodsPerWeek: 4 }, { subjectId: 'subj-5', periodsPerWeek: 5 },
            { subjectId: 'subj-6', periodsPerWeek: 3 }, { subjectId: 'subj-7', periodsPerWeek: 2 },
        ]
    },
    {
        id: 'cls-11', className: 'Grade 11', numericValue: 11, capacity: 80, classTeacherId: teachers[1].id, classTeacherName: teachers[1].profile.fullName,
        sections: [
            { id: 'sec-11a', classId: 'cls-11', sectionName: 'A', capacity: 40, roomNumber: '201' },
        ],
        subjects: [
            { subjectId: 'subj-1', periodsPerWeek: 6 }, { subjectId: 'subj-2', periodsPerWeek: 5 },
            { subjectId: 'subj-4', periodsPerWeek: 5 }, { subjectId: 'subj-5', periodsPerWeek: 4 },
            { subjectId: 'subj-8', periodsPerWeek: 2 },
        ]
    }
];

const teacherAssignments: TeacherAssignment[] = [
    { teacherId: teachers[2].id, subjectId: 'subj-1' }, { teacherId: teachers[3].id, subjectId: 'subj-2' },
    { teacherId: teachers[4].id, subjectId: 'subj-3' }, { teacherId: teachers[5].id, subjectId: 'subj-4' },
    { teacherId: teachers[6].id, subjectId: 'subj-5' }, { teacherId: teachers[7].id, subjectId: 'subj-6' },
    { teacherId: teachers[8].id, subjectId: 'subj-7' }, { teacherId: teachers[9].id, subjectId: 'subj-8' },
];


const timetablePeriods: TimetablePeriod[] = [
    { id: 'p1', periodName: 'Period 1', startTime: '09:00', endTime: '09:45', isBreak: false },
    { id: 'p2', periodName: 'Period 2', startTime: '09:45', endTime: '10:30', isBreak: false },
    { id: 'b1', periodName: 'Break', startTime: '10:30', endTime: '10:45', isBreak: true },
    { id: 'p3', periodName: 'Period 3', startTime: '10:45', endTime: '11:30', isBreak: false },
    { id: 'p4', periodName: 'Period 4', startTime: '11:30', endTime: '12:15', isBreak: false },
    { id: 'b2', periodName: 'Lunch', startTime: '12:15', endTime: '13:00', isBreak: true },
    { id: 'p5', periodName: 'Period 5', startTime: '13:00', endTime: '13:45', isBreak: false },
    { id: 'p6', periodName: 'Period 6', startTime: '13:45', endTime: '14:30', isBreak: false },
];

let mockTimetables: Record<string, TimetableEntry[]> = {}; // Key: sectionId

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getClasses = async (): Promise<ClassInfo[]> => {
    await delay(500);
    return JSON.parse(JSON.stringify(classes));
};

export const getSubjects = async (): Promise<Subject[]> => {
    await delay(300);
    return JSON.parse(JSON.stringify(subjects));
};

export const getTimetablePeriods = async (): Promise<TimetablePeriod[]> => {
    await delay(100);
    return JSON.parse(JSON.stringify(timetablePeriods));
}

export const getTimetable = async (sectionId: string): Promise<TimetableEntry[]> => {
    await delay(400);
    if (!mockTimetables[sectionId]) {
        // Return an empty schedule if not generated yet
        return [];
    }
    return JSON.parse(JSON.stringify(mockTimetables[sectionId]));
};

export const generateTimetable = async (sectionId: string): Promise<TimetableEntry[]> => {
    await delay(1500); // Simulate complex generation
    const classInfo = classes.find(c => c.sections.some(s => s.id === sectionId));
    if (!classInfo) throw new Error("Class not found for section");

    const requiredPeriods: { subjectId: string }[] = [];
    classInfo.subjects.forEach(cs => {
        for (let i = 0; i < cs.periodsPerWeek; i++) {
            requiredPeriods.push({ subjectId: cs.subjectId });
        }
    });

    faker.helpers.shuffle(requiredPeriods);

    const newTimetable: TimetableEntry[] = [];
    const teacherSchedule: Record<string, Set<string>> = {}; // key: teacherId, value: Set of 'day-periodId'

    for (let day = 1; day <= 5; day++) { // Monday to Friday
        const dailySubjects = new Set<string>();
        for (const period of timetablePeriods.filter(p => !p.isBreak)) {
            const periodSlotKey = `${day}-${period.id}`;
            let placed = false;
            for (let i = 0; i < requiredPeriods.length; i++) {
                const req = requiredPeriods[i];
                if (dailySubjects.has(req.subjectId)) continue; // Avoid back-to-back same subject

                const assignment = teacherAssignments.find(a => a.subjectId === req.subjectId);
                if (!assignment) continue; // No teacher for this subject

                const teacherId = assignment.teacherId;
                if (!teacherSchedule[teacherId]) teacherSchedule[teacherId] = new Set();
                
                if (!teacherSchedule[teacherId].has(periodSlotKey)) {
                    // Slot is free for this teacher
                    newTimetable.push({
                        id: `tt-${day}-${period.id}-${sectionId}`,
                        dayOfWeek: day,
                        periodId: period.id,
                        subjectId: req.subjectId,
                        teacherId,
                    });
                    teacherSchedule[teacherId].add(periodSlotKey);
                    dailySubjects.add(req.subjectId);
                    requiredPeriods.splice(i, 1); // Remove from pool
                    placed = true;
                    break;
                }
            }
        }
    }
    
    // Denormalize for UI
    const finalTimetable = newTimetable.map(entry => {
        const subject = subjects.find(s => s.id === entry.subjectId);
        const teacher = teachers.find(t => t.id === entry.teacherId);
        return {
            ...entry,
            subjectName: subject?.subjectName,
            teacherName: teacher?.profile.fullName.split(' ')[0], // First name only
            subjectColor: subject?.color
        }
    })

    mockTimetables[sectionId] = finalTimetable;
    return JSON.parse(JSON.stringify(finalTimetable));
};