
import React, { useState, useEffect, useCallback } from 'react';
import * as attendanceService from '../../services/attendanceService';
import * as academicService from '../../services/academicService';
import { Student, AttendanceRecord, AttendanceStatus, ClassInfo } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

const statusConfig = {
    [AttendanceStatus.PRESENT]: { text: 'P', color: 'bg-green-500 hover:bg-green-600', selectedColor: 'bg-green-600 ring-2 ring-green-400' },
    [AttendanceStatus.ABSENT]: { text: 'A', color: 'bg-red-500 hover:bg-red-600', selectedColor: 'bg-red-600 ring-2 ring-red-400' },
    [AttendanceStatus.LATE]: { text: 'L', color: 'bg-yellow-500 hover:bg-yellow-600', selectedColor: 'bg-yellow-600 ring-2 ring-yellow-400' },
    [AttendanceStatus.HALF_DAY]: { text: 'H', color: 'bg-orange-500 hover:bg-orange-600', selectedColor: 'bg-orange-600 ring-2 ring-orange-400' },
    [AttendanceStatus.ON_LEAVE]: { text: 'OL', color: 'bg-blue-500 hover:bg-blue-600', selectedColor: 'bg-blue-600 ring-2 ring-blue-400' },
};

const DailyAttendanceMarker: React.FC = () => {
    const [classes, setClasses] = useState<ClassInfo[]>([]);
    const [selectedSection, setSelectedSection] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [students, setStudents] = useState<Student[]>([]);
    const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const loadClasses = async () => {
            const classData = await academicService.getClasses();
            setClasses(classData);
            if (classData.length > 0 && classData[0].sections.length > 0) {
                setSelectedSection(classData[0].sections[0].id);
            }
        };
        loadClasses();
    }, []);

    const fetchAttendanceData = useCallback(async () => {
        if (!selectedSection || !date) return;
        setIsLoading(true);
        const { students, attendance: attendanceData } = await attendanceService.getAttendanceForClass(selectedSection, date);
        setStudents(students);
        const attendanceMap = attendanceData.reduce((acc, record) => {
            acc[record.studentId] = record;
            return acc;
        }, {} as Record<string, AttendanceRecord>);
        setAttendance(attendanceMap);
        setIsLoading(false);
    }, [selectedSection, date]);

    useEffect(() => {
        fetchAttendanceData();
    }, [fetchAttendanceData]);

    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setAttendance(prev => ({
            ...prev,
            [studentId]: { studentId, status }
        }));
    };
    
    const handleMarkAllPresent = () => {
        const newAttendance = { ...attendance };
        students.forEach(student => {
            newAttendance[student.studentId] = { studentId: student.studentId, status: AttendanceStatus.PRESENT };
        });
        setAttendance(newAttendance);
    };

    const handleSave = async () => {
        setIsSaving(true);
        const attendanceData: AttendanceRecord[] = Object.values(attendance);
        await attendanceService.markAttendance(selectedSection, date, attendanceData);
        setIsSaving(false);
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Mark Daily Attendance</h2>
            {/* Filters */}
            <div className="bg-gray-700/50 p-4 rounded-lg flex flex-col md:flex-row md:items-end gap-4">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-300 mb-1">Class</label>
                    <select value={selectedSection} onChange={e => setSelectedSection(e.target.value)} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md">
                         {classes.map(c => (
                            <optgroup label={c.className} key={c.id}>
                                {c.sections.map(s => <option key={s.id} value={s.id}>{s.sectionName}</option>)}
                            </optgroup>
                        ))}
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-300 mb-1">Date</label>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md"/>
                </div>
                <Button onClick={handleMarkAllPresent} variant="secondary" className="w-full md:w-auto">Mark All Present</Button>
            </div>
            {/* Student List */}
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-300">
                     <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th className="p-4">Student</th>
                            <th className="p-4 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading && Array.from({length: 5}).map((_,i) => (
                             <tr key={i} className="border-b border-gray-700 animate-pulse">
                                <td className="p-4"><div className="h-6 bg-gray-600 rounded w-3/4"></div></td>
                                <td className="p-4"><div className="h-8 bg-gray-600 rounded w-full"></div></td>
                            </tr>
                        ))}
                        {!isLoading && students.map(student => (
                            <tr key={student.studentId} className="border-b border-gray-700">
                                <td className="p-4 font-medium flex items-center space-x-3">
                                    <img src={student.user.profile.photoUrl} alt={student.user.profile.fullName} className="w-10 h-10 rounded-full"/>
                                    <div>
                                        <p className="text-white">{student.user.profile.fullName}</p>
                                        <p className="text-xs text-gray-400">Roll No: {student.rollNumber}</p>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className="flex justify-center space-x-2">
                                        {Object.values(AttendanceStatus).map(status => {
                                            const config = statusConfig[status];
                                            const currentStatus = attendance[student.studentId]?.status;
                                            const isSelected = currentStatus === status;
                                            return (
                                                <button 
                                                    key={status}
                                                    onClick={() => handleStatusChange(student.studentId, status)}
                                                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full text-white font-bold text-xs md:text-sm transition-all ${isSelected ? config.selectedColor : config.color}`}
                                                    title={status.replace('_', ' ')}
                                                >
                                                    {config.text}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-end">
                <Button onClick={handleSave} isLoading={isSaving} className="w-full md:w-auto">Save Attendance</Button>
            </div>
        </div>
    );
};

export default DailyAttendanceMarker;
