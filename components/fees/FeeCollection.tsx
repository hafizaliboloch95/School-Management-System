
import React, { useState } from 'react';
import * as studentService from '../../services/studentService';
import * as feeService from '../../services/feeService';
import { Student, StudentFeeSummary, FeePayment } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import FeeReceipt from './FeeReceipt';
import { useToast } from '../common/Toast';

const FeeCollection: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchedStudent, setSearchedStudent] = useState<Student | null>(null);
    const [feeSummary, setFeeSummary] = useState<StudentFeeSummary | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isCollecting, setIsCollecting] = useState(false);
    const [isReceiptVisible, setIsReceiptVisible] = useState(false);
    const [receiptData, setReceiptData] = useState<FeePayment | null>(null);
    const { showToast, ToastComponent } = useToast();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) {
            showToast("Please enter a search term.", 'error');
            return;
        }
        setIsLoading(true);
        setSearchedStudent(null);
        setFeeSummary(null);
        try {
            const result = await studentService.getStudents(1, 1, { search: searchTerm });
            if (result.students.length > 0) {
                const student = result.students[0];
                setSearchedStudent(student);
                const summary = await feeService.getStudentFeeSummary(student.studentId);
                setFeeSummary(summary);
            } else {
                showToast("No student found with that name or admission number.", 'error');
            }
        } catch (error) {
            showToast("An error occurred while searching.", 'error');
        }
        setIsLoading(false);
    };

    const handleCollectFee = async () => {
        if (!searchedStudent || !feeSummary) return;
        setIsCollecting(true);
        try {
            const itemsToPay = feeSummary.installments
                .filter(i => i.status !== 'paid')
                .map(i => ({ installmentId: i.id, amountPaid: i.dueAmount }));
            const totalAmount = itemsToPay.reduce((sum, item) => sum + item.amountPaid, 0);
            
            if (totalAmount <= 0) {
                showToast("No due amount to collect.", 'error');
                setIsCollecting(false);
                return;
            }

            const payment = await feeService.processPayment(searchedStudent.studentId, totalAmount, itemsToPay);
            setReceiptData(payment);
            setIsReceiptVisible(true);
            showToast("Payment collected successfully!", "success");

            // Refresh fee summary
            const summary = await feeService.getStudentFeeSummary(searchedStudent.studentId);
            setFeeSummary(summary);
        } catch (error) {
            showToast("Failed to process payment.", "error");
        }
        setIsCollecting(false);
    };

    return (
        <div className="space-y-4">
            <ToastComponent />
            <h2 className="text-xl font-semibold">Collect Student Fees</h2>
            <form onSubmit={handleSearch} className="flex space-x-2">
                <input
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Search by name or admission no..."
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md"
                />
                <Button type="submit" isLoading={isLoading} className="w-auto">Search Student</Button>
            </form>

            {searchedStudent && feeSummary && (
                <div className="bg-gray-700/50 p-4 rounded-lg space-y-4 animate-fade-in">
                    {/* Student Info & Fee Summary */}
                    <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                            <img src={searchedStudent.user.profile.photoUrl} className="w-16 h-16 rounded-full" alt={searchedStudent.user.profile.fullName}/>
                            <div>
                                <h3 className="text-xl font-bold text-white">{searchedStudent.user.profile.fullName}</h3>
                                <p className="text-sm text-gray-400">{searchedStudent.className}-{searchedStudent.sectionName} | Adm No: {searchedStudent.admissionNumber}</p>
                            </div>
                        </div>
                        <div className="text-right">
                             <p className="text-sm text-gray-400">Total Due</p>
                             <p className={`text-3xl font-bold ${feeSummary.totalDue > 0 ? 'text-red-400' : 'text-green-400'}`}>₹{feeSummary.totalDue.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <InfoBox label="Total Fee" value={`₹${feeSummary.totalFee.toLocaleString()}`} />
                        <InfoBox label="Discount" value={`₹${feeSummary.totalDiscount.toLocaleString()}`} className="text-green-400"/>
                        <InfoBox label="Paid" value={`₹${feeSummary.totalPaid.toLocaleString()}`} className="text-green-400"/>
                        <InfoBox label="Balance" value={`₹${feeSummary.totalDue.toLocaleString()}`} className={feeSummary.totalDue > 0 ? 'text-red-400' : 'text-green-400'}/>
                    </div>
                     {/* Installments Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-400 uppercase bg-gray-900/30">
                                <tr>
                                    <th className="p-2">Installment</th><th className="p-2">Due Date</th>
                                    <th className="p-2 text-right">Amount</th><th className="p-2 text-right">Late Fee</th>
                                    <th className="p-2 text-right">Paid</th><th className="p-2 text-right">Due</th>
                                    <th className="p-2 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                {feeSummary.installments.map(inst => (
                                    <tr key={inst.id} className="border-t border-gray-600">
                                        <td className="p-2 font-semibold text-white">{inst.name}</td>
                                        <td className="p-2">{inst.dueDate}</td>
                                        <td className="p-2 text-right">₹{inst.amount.toLocaleString()}</td>
                                        <td className={`p-2 text-right ${inst.lateFee > 0 ? 'text-red-400' : ''}`}>₹{inst.lateFee.toLocaleString()}</td>
                                        <td className="p-2 text-right text-green-400">₹{inst.paidAmount.toLocaleString()}</td>
                                        <td className="p-2 text-right font-bold">₹{inst.dueAmount.toLocaleString()}</td>
                                        <td className="p-2 text-center">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                                                inst.status === 'paid' ? 'bg-green-500/20 text-green-300' :
                                                inst.status === 'overdue' ? 'bg-red-500/20 text-red-300' :
                                                'bg-yellow-500/20 text-yellow-300'
                                            }`}>{inst.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Collect Fee section */}
                    <div className="border-t border-gray-600 pt-4 flex justify-end">
                        <Button onClick={handleCollectFee} isLoading={isCollecting} disabled={feeSummary.totalDue === 0}>
                            Collect Payment (₹{feeSummary.totalDue.toLocaleString()})
                        </Button>
                    </div>
                </div>
            )}
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
            
            <Modal isOpen={isReceiptVisible} onClose={() => setIsReceiptVisible(false)} title="Payment Receipt" size="lg">
                {receiptData && searchedStudent && <FeeReceipt payment={receiptData} student={searchedStudent} />}
            </Modal>
        </div>
    );
};

const InfoBox: React.FC<{label: string, value: string, className?: string}> = ({label, value, className}) => (
    <div className="bg-gray-800 p-2 rounded-md">
        <p className="text-xs text-gray-400">{label}</p>
        <p className={`font-bold text-lg ${className || 'text-white'}`}>{value}</p>
    </div>
);

export default FeeCollection;
