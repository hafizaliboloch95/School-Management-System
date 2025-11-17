
import React, { useState, useEffect } from 'react';
import * as hrService from '../../services/hrService';
import { PayrollCycle, PayrollEntry } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Payslip from './Payslip';

const PayrollManager: React.FC = () => {
    const [cycles, setCycles] = useState<PayrollCycle[]>([]);
    const [selectedCycleId, setSelectedCycleId] = useState<string>('');
    const [payrollData, setPayrollData] = useState<PayrollEntry[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isPayslipVisible, setIsPayslipVisible] = useState(false);
    const [selectedEntry, setSelectedEntry] = useState<PayrollEntry | null>(null);

    useEffect(() => {
        const fetchCycles = async () => {
            const data = await hrService.getPayrollCycles();
            setCycles(data);
            const draftCycle = data.find(c => c.status === 'draft');
            if (draftCycle) {
                setSelectedCycleId(draftCycle.id);
            } else if (data.length > 0) {
                setSelectedCycleId(data[0].id);
            }
        };
        fetchCycles();
    }, []);

    const handleRunPayroll = async () => {
        if (!selectedCycleId) return;
        setIsGenerating(true);
        setPayrollData([]);
        const data = await hrService.runPayroll(selectedCycleId);
        setPayrollData(data);
        setIsGenerating(false);
    };

    const handleViewPayslip = (entry: PayrollEntry) => {
        setSelectedEntry(entry);
        setIsPayslipVisible(true);
    };

    const selectedCycle = cycles.find(c => c.id === selectedCycleId);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-semibold">Process Payroll</h2>
                    <select
                        value={selectedCycleId}
                        onChange={(e) => setSelectedCycleId(e.target.value)}
                        className="p-2 bg-gray-700 border border-gray-600 rounded-md"
                    >
                        {cycles.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>
                <Button onClick={handleRunPayroll} isLoading={isGenerating} disabled={!selectedCycle || selectedCycle.status !== 'draft'}>
                    {selectedCycle?.status !== 'draft' ? 'Payroll Calculated' : 'Run Payroll'}
                </Button>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="p-4">Employee</th>
                                <th scope="col" className="p-4 text-right">Gross Salary</th>
                                <th scope="col" className="p-4 text-right">Deductions</th>
                                <th scope="col" className="p-4 text-right">Net Salary</th>
                                <th scope="col" className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(isLoading || isGenerating) && Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className="border-b border-gray-700 animate-pulse">
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2 ml-auto"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2 ml-auto"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2 ml-auto"></div></td>
                                    <td className="p-4"><div className="h-6 bg-gray-600 rounded w-full"></div></td>
                                </tr>
                            ))}
                            {!isGenerating && payrollData.map(entry => (
                                <tr key={entry.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4 font-medium flex items-center space-x-3">
                                        <img src={entry.staff.user.profile.photoUrl} alt={entry.staff.user.profile.fullName} className="w-8 h-8 rounded-full"/>
                                        <span>{entry.staff.user.profile.fullName}</span>
                                    </td>
                                    <td className="p-4 text-right">₹{entry.grossSalary.toLocaleString()}</td>
                                    <td className="p-4 text-right text-yellow-400">₹{entry.totalDeductions.toLocaleString()}</td>
                                    <td className="p-4 text-right font-bold text-green-400">₹{entry.netSalary.toLocaleString()}</td>
                                    <td className="p-4 text-center">
                                        <Button size="sm" variant="secondary" className="w-auto" onClick={() => handleViewPayslip(entry)}>
                                            View Payslip
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {!isGenerating && payrollData.length === 0 && (
                        <div className="text-center p-10 text-gray-400">
                           {selectedCycle?.status === 'draft' ? 'Run payroll to see the results.' : 'Payroll data is not available.'}
                        </div>
                    )}
                </div>
            </div>
            <Modal isOpen={isPayslipVisible} onClose={() => setIsPayslipVisible(false)} title="Salary Payslip" size="lg">
                {selectedEntry && <Payslip entry={selectedEntry} />}
            </Modal>
        </div>
    );
};

export default PayrollManager;
