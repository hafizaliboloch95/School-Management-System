

import { Student, StudentListResponse, UserRole, UserStatus, BloodGroup, StudentStatus as StudentStatusEnum, User, DocumentType } from '../types';
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';

// --- MOCK DATABASE ---
const createMockUser = (role: UserRole, id: string): User => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const fullName = `${firstName} ${lastName}`;
    // Manually create a username to bypass the problematic faker.internet.userName() function.
    // This format is similar to what the original function would produce.
    const username = `${firstName.toLowerCase()}_${lastName.toLowerCase()}${faker.number.int({ max: 999 })}`;

    return {
        id,
        username,
        email: faker.internet.email({ firstName, lastName }),
        role,
        status: UserStatus.ACTIVE,
        lastLogin: faker.date.recent().toISOString(),
        failedLoginAttempts: 0,
        lockoutUntil: null,
        profile: {
            fullName,
            photoUrl: `https://i.pravatar.cc/150?u=${id}`,
            phone: faker.phone.number(),
            address: faker.location.streetAddress(),
            dateOfBirth: faker.date.birthdate().toISOString().split('T')[0],
        },
    };
};

const createMockStudent = (id: string): Student => {
    const studentUser = createMockUser(UserRole.STUDENT, `user-student-${id}`);
    const fatherUser = createMockUser(UserRole.PARENT, `user-father-${id}`);
    const motherUser = createMockUser(UserRole.PARENT, `user-mother-${id}`);
    const admissionDate = faker.date.past({ years: 5 });

    return {
        studentId: `stu-${id}`,
        admissionNumber: `${admissionDate.getFullYear()}-${String(id).padStart(4, '0')}`,
        userId: studentUser.id,
        user: studentUser,
        classId: faker.helpers.arrayElement(['cls-10', 'cls-11', 'cls-12']),
        className: faker.helpers.arrayElement(['Grade 10', 'Grade 11', 'Grade 12']),
        sectionId: faker.helpers.arrayElement(['sec-a', 'sec-b', 'sec-c']),
        sectionName: faker.helpers.arrayElement(['A', 'B', 'C']),
        rollNumber: faker.number.int({ min: 1, max: 50 }),
        admissionDate: admissionDate.toISOString().split('T')[0],
        dateOfBirth: studentUser.profile.dateOfBirth,
        bloodGroup: faker.helpers.objectValue(BloodGroup),
        nationality: 'Indian',
        religion: faker.helpers.arrayElement(['Hinduism', 'Islam', 'Christianity', 'Sikhism']),
        status: StudentStatusEnum.ACTIVE,
        parents: [
            { parentId: `par-f-${id}`, userId: fatherUser.id, user: fatherUser, relationship: 'father', isPrimaryContact: true },
            { parentId: `par-m-${id}`, userId: motherUser.id, user: motherUser, relationship: 'mother', isPrimaryContact: false },
        ],
        documents: [
            // FIX: Use DocumentType enum instead of string literals
            { documentId: `doc-bc-${id}`, documentType: DocumentType.BIRTH_CERTIFICATE, fileName: 'birth_cert.pdf', filePath: '#', uploadedAt: faker.date.past().toISOString() },
            // FIX: Use DocumentType enum instead of string literals
            { documentId: `doc-ph-${id}`, documentType: DocumentType.PHOTO, fileName: 'photo.jpg', filePath: '#', uploadedAt: faker.date.past().toISOString() },
        ],
        disciplinaryRecords: [],
    };
};

const mockStudents: Student[] = Array.from({ length: 150 }, (_, i) => createMockStudent(String(i + 1)));

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStudents = async (
    page = 1,
    limit = 10,
    filters: { status?: string; classId?: string; search?: string } = {},
    sort: { key?: string; order?: 'asc' | 'desc' } = {}
): Promise<StudentListResponse> => {
    await delay(700); // Simulate network latency

    let filteredStudents = [...mockStudents];

    // Filtering
    if (filters.status) {
        filteredStudents = filteredStudents.filter(s => s.status === filters.status);
    }
    if (filters.classId) {
        filteredStudents = filteredStudents.filter(s => s.classId === filters.classId);
    }
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredStudents = filteredStudents.filter(s =>
            s.user.profile.fullName.toLowerCase().includes(searchTerm) ||
            s.admissionNumber.toLowerCase().includes(searchTerm) ||
            s.parents.some(p => p.user.profile.fullName.toLowerCase().includes(searchTerm))
        );
    }

    // Sorting
    if (sort.key) {
        filteredStudents.sort((a, b) => {
            let valA: any;
            let valB: any;
            switch(sort.key) {
                case 'name':
                    valA = a.user.profile.fullName;
                    valB = b.user.profile.fullName;
                    break;
                case 'admissionNumber':
                    valA = a.admissionNumber;
                    valB = b.admissionNumber;
                    break;
                case 'rollNumber':
                    valA = a.rollNumber;
                    valB = b.rollNumber;
                    break;
                default:
                    return 0;
            }

            if (valA < valB) return sort.order === 'asc' ? -1 : 1;
            if (valA > valB) return sort.order === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // Pagination
    const total = filteredStudents.length;
    const totalPages = Math.ceil(total / limit);
    const paginatedStudents = filteredStudents.slice((page - 1) * limit, page * limit);

    return {
        students: paginatedStudents,
        total,
        page,
        totalPages,
    };
};

export const getStudentById = async (studentId: string): Promise<Student | null> => {
    await delay(500);
    const student = mockStudents.find(s => s.studentId === studentId);
    return student ? { ...student } : null; // Return a copy
};

export const addStudent = async (studentData: any): Promise<{ success: boolean; student: Student | null }> => {
    await delay(1200);
    const newId = String(mockStudents.length + 1);
    const newStudent = createMockStudent(newId);
    
    // In a real app, you would map studentData to the newStudent object
    newStudent.user.profile.fullName = studentData.personal.fullName;
    newStudent.user.email = studentData.personal.email;
    // ... and so on for all fields

    mockStudents.unshift(newStudent);
    return { success: true, student: newStudent };
};