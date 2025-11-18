import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import {
    Exam,
    ExamStatus,
    Question,
    QuestionType,
    ReportCardData,
    Student,
} from '../types';
import * as studentService from './studentService';

// --- MOCK DATABASE & DATA GENERATION ---

let mockExams: Exam[] = [];
let mockQuestions: Record<string, Question[]> = {};
let mockReportCards: Record<string, ReportCardData> = {}; // Key: `examId-studentId`

const subjects = [
    { id: 'subj-1', name: 'Mathematics' },
    { id: 'subj-2', name: 'Physics' },
    { id: 'subj-3', name: 'Chemistry' },
    { id: 'subj-5', name: 'English' },
];

const populateInitialData = async () => {
    if (mockExams.length > 0) return;

    // 1. Create Exams
    const examTypes = ['Mid-Term', 'Final Exam'];
    let examIdCounter = 1;

    examTypes.forEach(type => {
        subjects.forEach(subject => {
            const date = type === 'Mid-Term' ? faker.date.recent({ days: 10 }) : faker.date.soon({ days: 30 });
            const status = new Date() > new Date(date)
                ? (Math.random() > 0.5 ? ExamStatus.COMPLETED : ExamStatus.PUBLISHED)
                : new Date().toISOString().split('T')[0] === date.toISOString().split('T')[0]
                ? ExamStatus.LIVE
                : ExamStatus.UPCOMING;

            const exam: Exam = {
                id: `exam-${examIdCounter}`,
                name: `${type} - ${subject.name}`,
                classId: 'cls-10',
                className: 'Grade 10',
                subjectId: subject.id,
                subjectName: subject.name,
                date: date.toISOString().split('T')[0],
                startTime: '10:00',
                durationMinutes: 60,
                totalMarks: 100,
                status,
            };
            mockExams.push(exam);

            // 2. Create Questions for each exam
            const questions: Question[] = [];
            for (let i = 1; i <= 20; i++) {
                questions.push({
                    id: `q-${exam.id}-${i}`,
                    examId: exam.id,
                    type: QuestionType.MCQ,
                    text: `What is the correct answer for question ${i} in ${subject.name}? This is placeholder text to demonstrate the question content.`,
                    options: [
                        { id: 'a', text: `Option A for question ${i}` },
                        { id: 'b', text: `Option B for question ${i}` },
                        { id: 'c', text: `Option C for question ${i}` },
                        { id: 'd', text: `Option D for question ${i}` },
                    ],
                    correctAnswer: faker.helpers.arrayElement(['a', 'b', 'c', 'd']),
                    marks: 5,
                });
            }
            mockQuestions[exam.id] = questions;
            examIdCounter++;
        });
    });

    // 3. Generate Report Cards for completed exams
    const students = (await studentService.getStudents(1, 5, { classId: 'cls-10' })).students;
    const completedExams = mockExams.filter(e => e.status === ExamStatus.COMPLETED || e.status === ExamStatus.PUBLISHED);

    for (const exam of completedExams) {
        for (const student of students) {
            const performance = subjects.map(s => {
                const marksObtained = faker.number.int({ min: 45, max: 98 });
                return {
                    subjectName: s.name,
                    marksObtained,
                    totalMarks: 100,
                    grade: marksObtained > 90 ? 'A+' : marksObtained > 80 ? 'A' : 'B',
                    remarks: 'Good',
                };
            });
            const totalMarksObtained = performance.reduce((sum, p) => sum + p.marksObtained, 0);
            const totalPossibleMarks = performance.length * 100;
            const percentage = Math.round((totalMarksObtained / totalPossibleMarks) * 100);

            const report: ReportCardData = {
                student,
                exam,
                performance,
                totalMarksObtained,
                percentage,
                classRank: faker.number.int({ min: 1, max: 40 }),
                overallGrade: percentage > 90 ? 'A+' : 'A',
                attendance: { totalDays: 120, presentDays: 115 },
                teacherRemarks: faker.lorem.sentence(),
            };
            mockReportCards[`${exam.id}-${student.studentId}`] = report;
        }
    }
};

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getExams = async (): Promise<Exam[]> => {
    await populateInitialData();
    await delay(500);
    return JSON.parse(JSON.stringify(mockExams));
};

export const getQuestionBankForExam = async (examId: string): Promise<Question[]> => {
    await populateInitialData();
    await delay(700);
    return mockQuestions[examId] || [];
};

export const getReportCardData = async (examId: string, studentId: string): Promise<ReportCardData | null> => {
    await populateInitialData();
    await delay(800);
    const report = mockReportCards[`${examId}-${studentId}`];
    return report ? JSON.parse(JSON.stringify(report)) : null;
};
