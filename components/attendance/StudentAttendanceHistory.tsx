
import React, { useState } from 'react';
import * as attendanceService from '../../services/attendanceService';
import * as studentService from '../../services/studentService';
import { Student, AttendanceRecord, AttendanceStatus } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';
import { useToast } from '../common/Toast';

const StudentAttendanceHistory: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [history, setHistory] = useState<(AttendanceRecord & { date: string })[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { showToast, ToastComponent } = useToast();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;
        
        setIsLoading(true);
        setSelectedStudent(null);
        setHistory([]);
        
        try {
            const result = await studentService.getStudents(1, 1, { search: searchTerm });
            if (result.students.length > 0) {
                const student = result.students[0];
                setSelectedStudent(student);
                const historyData = await attendanceService.getStudentAttendanceHistory(student.studentId);
                setHistory(historyData);
            } else {
                showToast("No student found with that name or admission number.", 'error');
            }
        } catch (error) {
            showToast("An error occurred while searching.", 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusStyle = (status: AttendanceStatus) => {
        switch (status) {
            case AttendanceStatus.PRESENT: return 'bg-green-500/20 text-green-300 border-green-500';
            case AttendanceStatus.ABSENT: return 'bg-red-500/20 text-red-300 border-red-500';
            case AttendanceStatus.LATE: return 'bg-yellow-500/20 text-yellow-300 border-yellow-500';
            case AttendanceStatus.HALF_DAY: return 'bg-orange-500/20 text-orange-300 border-orange-500';
            case AttendanceStatus.ON_LEAVE: return 'bg-blue-500/20 text-blue-300 border-blue-500';
            default: return 'bg-gray-500/20 text-gray-300 border-gray-500';
        }
    };

    // Calculate Stats
    const totalDays = history.length;
    const presentDays = history.filter(h => h.status === AttendanceStatus.PRESENT || h.status === AttendanceStatus.LATE || h.status === AttendanceStatus.HALF_DAY).length;
    const absentDays = history.filter(h => h.status === AttendanceStatus.ABSENT).length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : '0';

    return (
        <div className="space-y-6">
            <ToastComponent />
            <h2 className="text-xl font-semibold">Student Attendance History</h2>
            
            <form onSubmit={handleSearch} className="flex gap-2">
                <input
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Search by name or admission no..."
                    className="w-full md:w-1/3 p-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <Button type="submit" isLoading={isLoading} className="w-auto">Search</Button>
            </form>

            {selectedStudent && (
                <div className="space-y-6 animate-fade-in">
                    {/* Student Profile & Summary */}
                    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex flex-col md:flex-row gap-6 items-center md:items-start">
                        <img src={selectedStudent.user.profile.photoUrl} alt={selectedStudent.user.profile.fullName} className="w-24 h-24 rounded-full border-4 border-purple-500" />
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="text-2xl font-bold text-white">{selectedStudent.user.profile.fullName}</h3>
                            <p className="text-gray-400">Class: {selectedStudent.className}-{selectedStudent.sectionName} | Roll No: {selectedStudent.rollNumber}</p>
                            <p className="text-sm text-gray-500 mt-1">Admission No: {selectedStudent.admissionNumber}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="bg-gray-700/50 p-3 rounded-lg min-w-[80px]">
                                <p className="text-xs text-gray-400 uppercase">Present</p>
                                <p className="text-xl font-bold text-green-400">{attendancePercentage}%</p>
                            </div>
                            <div className="bg-gray-700/50 p-3 rounded-lg min-w-[80px]">
                                <p className="text-xs text-gray-400 uppercase">Days</p>
                                <p className="text-xl font-bold text-white">{totalDays}</p>
                            </div>
                            <div className="bg-gray-700/50 p-3 rounded-lg min-w-[80px]">
                                <p className="text-xs text-gray-400 uppercase">Absent</p>
                                <p className="text-xl font-bold text-red-400">{absentDays}</p>
                            </div>
                        </div>
                    </div>

                    {/* History List */}
                    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                        <div className="p-4 border-b border-gray-700 bg-gray-700/30">
                            <h4 className="font-semibold text-white">Attendance Log</h4>
                        </div>
                        <div className="max-h-[500px] overflow-y-auto">
                            {history.length > 0 ? (
                                <table className="w-full text-sm text-left text-gray-300">
                                    <thead className="text-xs text-gray-400 uppercase bg-gray-700 sticky top-0">
                                        <tr>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-700">
                                        {history.map((record, index) => (
                                            <tr key={index} className="hover:bg-gray-700/30">
                                                <td className="p-4 font-medium">{new Date(record.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</td>
                                                <td className="p-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold border ${getStatusStyle(record.status)} capitalize`}>
                                                        {record.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-gray-400">{record.remarks || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="p-8 text-center text-gray-500">No attendance records found for this student.</div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default StudentAttendanceHistory;
