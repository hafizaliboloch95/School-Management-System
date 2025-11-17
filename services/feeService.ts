
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import {
    FeeType,
    FeeStructure,
    FeeInstallment,
    FeeDiscount,
    FeePayment,
    StudentFeeSummary,
    StudentFeeInstallment,
    FeeAnalyticsData,
    FeePaymentItem,
} from '../types';
import * as studentService from './studentService';

// --- MOCK DATABASE & DATA GENERATION ---

const feeTypes: FeeType[] = [
    { id: 'ft-1', name: 'Tuition Fee', code: 'TF-001', isRefundable: false, isTaxApplicable: false, isActive: true },
    { id: 'ft-2', name: 'Transport Fee', code: 'TRF-001', isRefundable: false, isTaxApplicable: false, isActive: true },
    { id: 'ft-3', name: 'Exam Fee', code: 'EXF-001', isRefundable: true, isTaxApplicable: false, isActive: true },
    { id: 'ft-4', name: 'Hostel Fee', code: 'HF-001', isRefundable: false, isTaxApplicable: false, isActive: true },
];

const feeStructures: FeeStructure[] = [
    { id: 'fs-10-1', academicYearId: 'ay-1', classId: 'cls-10', feeTypeId: 'ft-1', amount: 60000, frequency: 'annual' },
    { id: 'fs-10-2', academicYearId: 'ay-1', classId: 'cls-10', feeTypeId: 'ft-2', amount: 12000, frequency: 'annual' },
    { id: 'fs-11-1', academicYearId: 'ay-1', classId: 'cls-11', feeTypeId: 'ft-1', amount: 75000, frequency: 'annual' },
    { id: 'fs-11-2', academicYearId: 'ay-1', classId: 'cls-11', feeTypeId: 'ft-2', amount: 12000, frequency: 'annual' },
    { id: 'fs-12-1', academicYearId: 'ay-1', classId: 'cls-12', feeTypeId: 'ft-1', amount: 80000, frequency: 'annual' },
];

const feeInstallments: FeeInstallment[] = [
    { id: 'fi-1', feeStructureId: 'fs-10-1', name: 'Term 1', installmentNumber: 1, amount: 30000, dueDate: '2024-06-15', lateFeeApplicable: true, lateFeeAmount: 500, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
    { id: 'fi-2', feeStructureId: 'fs-10-1', name: 'Term 2', installmentNumber: 2, amount: 30000, dueDate: '2024-11-15', lateFeeApplicable: true, lateFeeAmount: 500, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
    { id: 'fi-3', feeStructureId: 'fs-10-2', name: 'Annual Transport', installmentNumber: 1, amount: 12000, dueDate: '2024-07-01', lateFeeApplicable: true, lateFeeAmount: 200, lateFeeType: 'fixed', lateFeeGraceDays: 5 },
    { id: 'fi-4', feeStructureId: 'fs-11-1', name: 'Term 1', installmentNumber: 1, amount: 37500, dueDate: '2024-06-15', lateFeeApplicable: true, lateFeeAmount: 600, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
    { id: 'fi-5', feeStructureId: 'fs-11-1', name: 'Term 2', installmentNumber: 2, amount: 37500, dueDate: '2024-11-15', lateFeeApplicable: true, lateFeeAmount: 600, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
    { id: 'fi-6', feeStructureId: 'fs-12-1', name: 'Term 1', installmentNumber: 1, amount: 40000, dueDate: '2024-06-15', lateFeeApplicable: true, lateFeeAmount: 700, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
    { id: 'fi-7', feeStructureId: 'fs-12-1', name: 'Term 2', installmentNumber: 2, amount: 40000, dueDate: '2024-11-15', lateFeeApplicable: true, lateFeeAmount: 700, lateFeeType: 'fixed', lateFeeGraceDays: 10 },
];

const discounts: FeeDiscount[] = [
    { id: 'd-1', name: 'Sibling Discount', code: 'SIB10', type: 'percentage', value: 10, isActive: true },
    { id: 'd-2', name: 'Merit Scholarship', code: 'MERIT5K', type: 'fixed_amount', value: 5000, isActive: true },
];

let mockPayments: FeePayment[] = [];

// Helper to calculate late fee
const calculateLateFee = (installment: FeeInstallment): number => {
    if (!installment.lateFeeApplicable) return 0;
    const dueDate = new Date(installment.dueDate);
    dueDate.setDate(dueDate.getDate() + installment.lateFeeGraceDays);
    const today = new Date();
    if (today > dueDate) {
        return installment.lateFeeAmount;
    }
    return 0;
};

// --- API FUNCTIONS ---
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStudentFeeSummary = async (studentId: string): Promise<StudentFeeSummary | null> => {
    await delay(800);
    const student = await studentService.getStudentById(studentId);
    if (!student) return null;

    // Simulate some payments for realism
    if (mockPayments.filter(p => p.studentId === studentId).length === 0 && student.rollNumber > 10) {
        const instToPay = feeInstallments.find(fi => fi.dueDate < new Date().toISOString() && student.classId === feeStructures.find(fs=>fs.id === fi.feeStructureId)?.classId);
        if(instToPay) {
            processPayment(studentId, instToPay.amount, [{ installmentId: instToPay.id, amountPaid: instToPay.amount }]);
        }
    }


    const applicableStructures = feeStructures.filter(fs => fs.classId === student.classId);
    const studentPayments = mockPayments.filter(p => p.studentId === studentId);

    let totalFee = 0;
    let totalPaid = 0;
    
    // Simple discount mock
    const totalDiscount = student.rollNumber <= 5 ? 5000 : 0; 

    const detailedInstallments: StudentFeeInstallment[] = [];

    applicableStructures.forEach(structure => {
        totalFee += structure.amount;
        const installments = feeInstallments.filter(fi => fi.feeStructureId === structure.id);

        installments.forEach(inst => {
            const paymentItem = studentPayments.flatMap(p => p.items).find(item => item.feeInstallmentId === inst.id);
            const paidAmount = paymentItem ? paymentItem.amountPaid : 0;
            const isPaid = paidAmount >= inst.amount;
            const lateFee = isPaid ? 0 : calculateLateFee(inst);
            const dueAmount = isPaid ? 0 : (inst.amount - paidAmount + lateFee);

            detailedInstallments.push({
                ...inst,
                paidAmount,
                lateFee,
                dueAmount,
                status: isPaid ? 'paid' : (lateFee > 0 ? 'overdue' : 'unpaid'),
                paymentId: paymentItem ? studentPayments.find(p => p.items.some(i => i.feeInstallmentId === inst.id))?.receiptNumber : undefined,
            });
            totalPaid += paidAmount;
        });
    });

    const totalDue = totalFee - totalPaid - totalDiscount + detailedInstallments.reduce((sum, i) => sum + i.lateFee, 0);

    return {
        totalFee,
        totalPaid,
        totalDiscount,
        totalDue: Math.max(0, totalDue),
        installments: detailedInstallments.sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()),
    };
};

export const getFeeAnalytics = async (): Promise<FeeAnalyticsData> => {
    await delay(1200);
    const students = (await studentService.getStudents(1, 200)).students;
    let totalOutstanding = 0;
    let defaultersCount = 0;
    let defaulterList: FeeAnalyticsData['defaulterList'] = [];

    for (const student of students) {
        const summary = await getStudentFeeSummary(student.studentId);
        if (summary && summary.totalDue > 0) {
            totalOutstanding += summary.totalDue;
            defaultersCount++;
            const overdueInstallment = summary.installments.find(i => i.status === 'overdue');
            const daysOverdue = overdueInstallment ? Math.max(0, Math.floor((new Date().getTime() - new Date(overdueInstallment.dueDate).getTime()) / (1000 * 3600 * 24))) : 0;

            if (defaulterList.length < 10) {
                 defaulterList.push({
                    studentId: student.studentId,
                    name: student.user.profile.fullName,
                    className: `${student.className}-${student.sectionName}`,
                    photoUrl: student.user.profile.photoUrl,
                    dueAmount: summary.totalDue,
                    daysOverdue,
                });
            }
        }
    }
    
    defaulterList.sort((a,b) => b.dueAmount - a.dueAmount);

    return {
        todayCollection: faker.number.int({ min: 50000, max: 200000 }),
        totalOutstanding,
        collectionPercentage: 85,
        defaultersCount,
        defaulterList,
    };
};

export const processPayment = async (studentId: string, amount: number, items: { installmentId: string; amountPaid: number }[]): Promise<FeePayment> => {
    await delay(1000);
    const receiptNumber = `FEE-${new Date().getFullYear()}-${faker.string.alphanumeric(6).toUpperCase()}`;
    const paymentItems: FeePaymentItem[] = items.map(item => ({
        feeInstallmentId: item.installmentId,
        amountPaid: item.amountPaid,
    }));

    const newPayment: FeePayment = {
        id: `pay-${faker.string.uuid()}`,
        receiptNumber,
        studentId,
        academicYearId: 'ay-1',
        paymentDate: new Date().toISOString().split('T')[0],
        totalAmount: amount,
        discountAmount: 0,
        lateFeeAmount: items.reduce((sum, item) => {
            const installment = feeInstallments.find(i => i.id === item.installmentId);
            return sum + (installment ? calculateLateFee(installment) : 0);
        }, 0),
        netAmount: amount,
        paymentMethod: 'cash',
        paymentStatus: 'completed',
        collectedBy: 'Alice Admin',
        items: paymentItems,
    };
    mockPayments.push(newPayment);
    return newPayment;
};

export const getFeeStructures = async () => {
    await delay(300);
    return feeStructures.map(fs => ({
        ...fs,
        feeTypeName: feeTypes.find(ft => ft.id === fs.feeTypeId)?.name,
    }));
}

export const getDiscounts = async () => {
    await delay(300);
    return discounts;
}
