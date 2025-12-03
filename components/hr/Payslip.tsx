
import React from 'react';
import { PayrollEntry } from '../../types';

interface PayslipProps {
  entry: PayrollEntry;
}

const Payslip: React.FC<PayslipProps> = ({ entry }) => {
    const { staff, basicSalary, allowancesBreakdown, totalAllowances, grossSalary, deductionsBreakdown, totalDeductions, netSalary, workingDays, presentDays } = entry;
  
    // FIX: Use Intl.NumberFormat for consistent and reliable currency formatting.
    // This resolves potential issues with toLocaleString's type inference in some environments.
    const currencyFormatter = new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <div className="bg-white text-gray-900 p-6 rounded-lg font-sans">
            <div className="text-center border-b pb-4 mb-4">
                <h2 className="text-2xl font-bold">SCHOOL NAME</h2>
                <p className="text-sm">Salary Slip for the month of November 2024</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                    <p><strong>Employee Name:</strong> {staff.user.profile.fullName}</p>
                    <p><strong>Designation:</strong> {staff.designationName}</p>
                </div>
                 <div className="text-right">
                    <p><strong>Employee Code:</strong> {staff.employeeCode}</p>
                    <p><strong>Department:</strong> {staff.departmentName}</p>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-x-4 text-sm mb-4 bg-gray-50 p-2 rounded-md">
                <p><strong>Working Days:</strong> {workingDays}</p>
                <p><strong>Present Days:</strong> {presentDays}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Earnings */}
                <div>
                    <h4 className="font-bold text-lg bg-gray-100 p-2">Earnings</h4>
                    <table className="w-full text-sm">
                        <tbody>
                            <tr className="border-b"><td className="p-2">Earned Basic Salary</td><td className="p-2 text-right">₹{currencyFormatter.format(basicSalary)}</td></tr>
                            {Object.entries(allowancesBreakdown).map(([key, value]) => (
                                // FIX: Cast value to number as Object.entries infers it as unknown.
                                <tr key={key} className="border-b"><td className="p-2 capitalize">{key}</td><td className="p-2 text-right">₹{currencyFormatter.format(value as number)}</td></tr>
                            ))}
                        </tbody>
                        <tfoot className="font-bold bg-gray-50">
                             <tr><td className="p-2">Gross Earnings</td><td className="p-2 text-right">₹{currencyFormatter.format(grossSalary)}</td></tr>
                        </tfoot>
                    </table>
                </div>
                {/* Deductions */}
                <div>
                    <h4 className="font-bold text-lg bg-gray-100 p-2">Deductions</h4>
                    <table className="w-full text-sm">
                         <tbody>
                            {Object.entries(deductionsBreakdown).map(([key, value]) => (
                                // FIX: Cast value to number as Object.entries infers it as unknown.
                                <tr key={key} className="border-b"><td className="p-2 uppercase">{key}</td><td className="p-2 text-right">₹{currencyFormatter.format(value as number)}</td></tr>
                            ))}
                        </tbody>
                        <tfoot className="font-bold bg-gray-50">
                             <tr><td className="p-2">Total Deductions</td><td className="p-2 text-right">₹{currencyFormatter.format(totalDeductions)}</td></tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
            <div className="mt-4 bg-purple-100 p-4 rounded-lg text-center">
                <p className="text-sm font-semibold text-purple-800">Net Salary</p>
                <p className="text-3xl font-bold text-purple-900">₹{currencyFormatter.format(netSalary)}</p>
            </div>

             <div className="mt-6 text-xs text-gray-500 text-center">
                This is a computer-generated payslip and does not require a signature.
            </div>

        </div>
    );
};

export default Payslip;
