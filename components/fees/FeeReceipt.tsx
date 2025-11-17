
import React from 'react';
import { FeePayment, Student } from '../../types';

interface FeeReceiptProps {
  payment: FeePayment;
  student: Student;
}

const FeeReceipt: React.FC<FeeReceiptProps> = ({ payment, student }) => {

    const toWords = (num: number): string => {
        const a = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
        const b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
        
        // FIX: Replaced reassignment of `num` with a new `numStr` variable to prevent type error.
        const numStr = num.toString();
        if (numStr.length > 9) return 'overflow';
        const n = ('000000000' + numStr).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n) return '';
        let str = '';
        str += (n[1] != '00') ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' crore ' : '';
        str += (n[2] != '00') ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' lakh ' : '';
        str += (n[3] != '00') ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' thousand ' : '';
        str += (n[4] != '0') ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + ' hundred ' : '';
        str += (n[5] != '00') ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) : '';
        return str.trim().split(' ').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ') + ' Only';
    }


  return (
    <div className="bg-white text-gray-900 p-6 rounded-lg font-sans">
      <div className="text-center border-b pb-4 mb-4">
        <h2 className="text-2xl font-bold">SCHOOL NAME</h2>
        <p className="text-sm">123 Education Lane, Knowledge City</p>
        <h3 className="text-lg font-semibold mt-2">Fee Receipt</h3>
      </div>
      <div className="flex justify-between text-sm mb-4">
        <div>
            <p><strong>Receipt No:</strong> {payment.receiptNumber}</p>
            <p><strong>Date:</strong> {payment.paymentDate}</p>
        </div>
        <div>
            <p><strong>Admission No:</strong> {student.admissionNumber}</p>
            <p><strong>Class:</strong> {student.className}-{student.sectionName}</p>
        </div>
      </div>
      <p className="text-sm mb-4"><strong>Received from:</strong> {student.user.profile.fullName}</p>
      
      <table className="w-full text-sm text-left mb-4">
        <thead className="bg-gray-100">
            <tr>
                <th className="p-2">Particulars</th>
                <th className="p-2 text-right">Amount Paid (INR)</th>
            </tr>
        </thead>
        <tbody>
            {payment.items.map((item, index) => (
                <tr key={index} className="border-b">
                    <td className="p-2">Payment for Installment ID: {item.feeInstallmentId}</td>
                    <td className="p-2 text-right">{item.amountPaid.toLocaleString('en-IN')}</td>
                </tr>
            ))}
             <tr className="border-b"><td className="p-2">Late Fees</td><td className="p-2 text-right">{payment.lateFeeAmount.toLocaleString('en-IN')}</td></tr>
        </tbody>
        <tfoot className="font-bold">
            <tr>
                <td className="p-2 text-right">Total:</td>
                <td className="p-2 text-right">₹{payment.totalAmount.toLocaleString('en-IN')}</td>
            </tr>
        </tfoot>
      </table>

      <p className="text-sm mb-4"><strong>Amount in Words:</strong> Rupees {toWords(payment.totalAmount)}</p>
      <p className="text-sm"><strong>Payment Method:</strong> <span className="capitalize">{payment.paymentMethod}</span></p>

      <div className="mt-8 flex justify-between items-end">
        <p className="text-xs text-gray-500">This is a computer-generated receipt.</p>
        <div className="text-center">
            <div className="w-32 h-10"></div>
            <p className="border-t pt-1 text-sm">Authorized Signatory</p>
        </div>
      </div>
    </div>
  );
};

export default FeeReceipt;
