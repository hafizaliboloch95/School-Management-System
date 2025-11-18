import React from 'react';
import { ReportCardData } from '../../types';

interface ReportCardProps {
  data: ReportCardData;
}

const ReportCard: React.FC<ReportCardProps> = ({ data }) => {
    const { student, exam, performance, totalMarksObtained, percentage, classRank, overallGrade, attendance, teacherRemarks } = data;

    const maxMarks = Math.max(...performance.map(p => p.marksObtained));
    const attendancePercentage = attendance.totalDays > 0 
        ? ((attendance.presentDays / attendance.totalDays) * 100).toFixed(2) 
        : '0.00';

    return (
        <div className="bg-white text-gray-900 p-8 rounded-lg font-sans max-w-4xl mx-auto printable-area">
            {/* Header */}
            <div className="text-center border-b-2 border-purple-700 pb-4 mb-4">
                <h1 className="text-3xl font-bold text-purple-800">SCHOOL NAME</h1>
                <p className="text-sm">123 Education Lane, Knowledge City</p>
                <h2 className="text-xl font-semibold mt-2">{exam.name} - Report Card</h2>
            </div>

            {/* Student Details */}
            <div className="grid grid-cols-4 gap-4 text-sm mb-6 bg-gray-50 p-4 rounded-lg">
                <div><strong>Student:</strong> {student.user.profile.fullName}</div>
                <div><strong>Admission No:</strong> {student.admissionNumber}</div>
                <div><strong>Class:</strong> {student.className}-{student.sectionName}</div>
                <div><strong>Roll No:</strong> {student.rollNumber}</div>
            </div>

            {/* Performance Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Marks Table */}
                <div className="md:col-span-2">
                    <h3 className="font-bold text-lg mb-2">Academic Performance</h3>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-2">Subject</th>
                                <th className="p-2 text-center">Total Marks</th>
                                <th className="p-2 text-center">Marks Obtained</th>
                                <th className="p-2 text-center">Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {performance.map(p => (
                                <tr key={p.subjectName} className="border-b">
                                    <td className="p-2 font-semibold">{p.subjectName}</td>
                                    <td className="p-2 text-center">{p.totalMarks}</td>
                                    <td className="p-2 text-center font-bold">{p.marksObtained}</td>
                                    <td className="p-2 text-center">{p.grade}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary & Chart */}
                <div>
                    <h3 className="font-bold text-lg mb-2">Overall Summary</h3>
                    <div className="bg-purple-50 p-4 rounded-lg space-y-2 text-sm">
                        <SummaryItem label="Total Marks" value={`${totalMarksObtained} / ${performance.length * 100}`} />
                        <SummaryItem label="Percentage" value={`${percentage}%`} />
                        <SummaryItem label="Overall Grade" value={overallGrade} />
                        <SummaryItem label="Class Rank" value={classRank.toString()} />
                    </div>

                    <h3 className="font-bold text-lg my-2 pt-2">Subject Analysis</h3>
                     <div className="space-y-2 text-xs">
                        {performance.map(p => (
                            <div key={p.subjectName}>
                                <div className="flex justify-between mb-1">
                                    <span className="font-semibold">{p.subjectName}</span>
                                    <span>{p.marksObtained}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${(p.marksObtained / p.totalMarks) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Remarks and Attendance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-sm">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Attendance</h4>
                    <p>Total Days: {attendance.totalDays}</p>
                    <p>Present Days: {attendance.presentDays}</p>
                    <p>Percentage: {attendancePercentage}%</p>
                </div>
                 <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">Teacher's Remarks</h4>
                    <p>{teacherRemarks}</p>
                </div>
            </div>
            
            {/* Footer */}
            <div className="mt-12 flex justify-between items-end">
                <p className="text-xs text-gray-500">Date of Issue: {new Date().toLocaleDateString()}</p>
                <div className="text-center">
                    <div className="w-32 h-10"></div>
                    <p className="border-t pt-1 text-sm">Principal's Signature</p>
                </div>
            </div>
        </div>
    );
};

const SummaryItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div className="flex justify-between">
        <span className="text-gray-600">{label}:</span>
        <span className="font-bold text-purple-800">{value}</span>
    </div>
);

export default ReportCard;