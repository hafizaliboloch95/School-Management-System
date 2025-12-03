

import React, { useState, useEffect, useCallback } from 'react';
import { Student, StudentListResponse } from '../../types';
import * as studentService from '../../services/studentService';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Icon from '../common/Icon';

interface StudentDirectoryProps {
  onViewStudent: (studentId: string) => void;
  onAddStudent: () => void;
}

const StudentDirectory: React.FC<StudentDirectoryProps> = ({ onViewStudent, onAddStudent }) => {
    const [data, setData] = useState<StudentListResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState({ status: 'active', classId: '', search: '' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await studentService.getStudents(page, 10, filters);
            setData(result);
        } catch (error) {
            console.error("Failed to fetch students:", error);
        } finally {
            setIsLoading(false);
        }
    }, [page, filters]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    
    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        // fetchData(); // This is redundant as the useEffect for filters/page will trigger it
    };

    const openQuickView = (student: Student) => {
        setSelectedStudent(student);
        setIsModalOpen(true);
    };

    const closeQuickView = () => {
        setIsModalOpen(false);
        setSelectedStudent(null);
    };

    const StatusChip: React.FC<{ status: string }> = ({ status }) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
            {status}
        </span>
    );
    
    // Helper component for mobile cards
    const InfoItem: React.FC<{ label: string; value: string; }> = ({ label, value }) => (
        <div>
            <p className="text-xs text-gray-400">{label}</p>
            <p className="font-semibold text-white truncate">{value}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h1 className="text-3xl font-bold">Student Directory</h1>
                <Button onClick={onAddStudent} className="w-full md:w-auto">Add New Student</Button>
            </div>

            {/* Filters */}
            <div className="bg-gray-800 p-4 rounded-lg">
                <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Search</label>
                        <input name="search" value={filters.search} onChange={handleFilterChange} placeholder="Search by name, admission no..." className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Class</label>
                        <select name="classId" value={filters.classId} onChange={handleFilterChange} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md">
                            <option value="">All Classes</option>
                            <option value="cls-10">Grade 10</option>
                            <option value="cls-11">Grade 11</option>
                            <option value="cls-12">Grade 12</option>
                        </select>
                    </div>
                    <div>
                         <Button type="submit" className="w-full">Search</Button>
                    </div>
                </form>
            </div>
            
            {/* Table for larger screens */}
            <div className="bg-gray-800 rounded-lg overflow-hidden hidden md:block">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="p-4">Name</th>
                                <th scope="col" className="p-4">Admission No.</th>
                                <th scope="col" className="p-4">Class</th>
                                <th scope="col" className="p-4">Roll No.</th>
                                <th scope="col" className="p-4">Parent Name</th>
                                <th scope="col" className="p-4">Status</th>
                                <th scope="col" className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && Array.from({length: 10}).map((_, i) => (
                                <tr key={i} className="border-b border-gray-700 animate-pulse">
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-full"></div></td>
                                </tr>
                            ))}
                            {!isLoading && data?.students.map(student => (
                                <tr key={student.studentId} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4 font-medium flex items-center space-x-3">
                                        <img src={student.user.profile.photoUrl} alt={student.user.profile.fullName} className="w-8 h-8 rounded-full"/>
                                        <span>{student.user.profile.fullName}</span>
                                    </td>
                                    <td className="p-4">{student.admissionNumber}</td>
                                    <td className="p-4">{student.className}-{student.sectionName}</td>
                                    <td className="p-4">{student.rollNumber}</td>
                                    <td className="p-4">{student.parents.find(p=>p.isPrimaryContact)?.user.profile.fullName}</td>
                                    <td className="p-4"><StatusChip status={student.status} /></td>
                                    <td className="p-4 flex items-center space-x-2">
                                        <button onClick={() => openQuickView(student)} className="text-gray-400 hover:text-white"><Icon name="eye" className="w-5 h-5"/></button>
                                        <button onClick={() => onViewStudent(student.studentId)} className="text-purple-400 hover:text-purple-300"><Icon name="arrow-right" className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Card list for mobile screens - REFACTORED */}
            <div className="md:hidden space-y-4">
                 {isLoading && Array.from({length: 5}).map((_, i) => (
                    <div key={i} className="bg-gray-800 rounded-lg shadow-md animate-pulse">
                        <div className="p-4">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 rounded-full bg-gray-700"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                                    <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                                    <div className="h-5 bg-gray-700 rounded w-1/4 mt-1"></div>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-700 grid grid-cols-2 gap-2">
                                <div className="space-y-1"><div className="h-2 bg-gray-700 rounded w-1/4"></div><div className="h-3 bg-gray-700 rounded w-3/4"></div></div>
                                <div className="space-y-1"><div className="h-2 bg-gray-700 rounded w-1/4"></div><div className="h-3 bg-gray-700 rounded w-1/3"></div></div>
                                <div className="space-y-1 col-span-2"><div className="h-2 bg-gray-700 rounded w-1/4"></div><div className="h-3 bg-gray-700 rounded w-full"></div></div>
                            </div>
                        </div>
                        <div className="p-2 bg-gray-900/50 grid grid-cols-2 gap-2">
                            <div className="h-8 bg-gray-700 rounded-md"></div>
                            <div className="h-8 bg-gray-700 rounded-md"></div>
                        </div>
                    </div>
                 ))}
                 {!isLoading && data?.students.map(student => (
                    <div key={student.studentId} className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
                        <div className="p-4">
                            <div className="flex items-start space-x-4">
                                <img src={student.user.profile.photoUrl} alt={student.user.profile.fullName} className="w-16 h-16 rounded-full border-2 border-purple-500"/>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-white">{student.user.profile.fullName}</h3>
                                    <p className="text-sm text-gray-400">Adm. No: {student.admissionNumber}</p>
                                    <div className="mt-1"><StatusChip status={student.status} /></div>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-700 grid grid-cols-2 gap-3 text-sm">
                                <InfoItem label="Class" value={`${student.className}-${student.sectionName}`} />
                                <InfoItem label="Roll No." value={student.rollNumber.toString()} />
                                <InfoItem label="Parent" value={student.parents.find(p=>p.isPrimaryContact)?.user.profile.fullName || 'N/A'} />
                            </div>
                        </div>
                        <div className="p-2 bg-gray-900/50 grid grid-cols-2 gap-2">
                            <Button size="sm" variant="secondary" onClick={() => openQuickView(student)} className="!w-full">
                                <Icon name="eye" className="w-4 h-4 mr-2" /> Quick View
                            </Button>
                            <Button size="sm" onClick={() => onViewStudent(student.studentId)} className="!w-full">
                                View Profile <Icon name="arrow-right" className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                 ))}
            </div>


            {/* Pagination */}
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
                <span>Showing {data ? ((page-1)*10)+1 : 0}-{Math.min(page*10, data?.total || 0)} of {data?.total}</span>
                <div className="flex items-center space-x-2">
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p-1)} disabled={page === 1} className="w-auto">Previous</Button>
                    <span>Page {page} of {data?.totalPages}</span>
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p+1)} disabled={page === (data?.totalPages || 1)} className="w-auto">Next</Button>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeQuickView} title="Student Quick View" size="lg">
                {selectedStudent && (
                     <div className="text-gray-300">
                        <div className="flex items-center space-x-4">
                            <img src={selectedStudent.user.profile.photoUrl} className="w-20 h-20 rounded-full" />
                            <div>
                                <h3 className="text-xl font-bold text-white">{selectedStudent.user.profile.fullName}</h3>
                                <p className="text-purple-400">{selectedStudent.admissionNumber}</p>
                            </div>
                        </div>
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div><span className="font-semibold text-gray-400">Class:</span> {selectedStudent.className}-{selectedStudent.sectionName}</div>
                             <div><span className="font-semibold text-gray-400">Roll No:</span> {selectedStudent.rollNumber}</div>
                             <div><span className="font-semibold text-gray-400">DOB:</span> {selectedStudent.dateOfBirth}</div>
                             <div><span className="font-semibold text-gray-400">Blood Group:</span> {selectedStudent.bloodGroup}</div>
                             <div className="sm:col-span-2"><span className="font-semibold text-gray-400">Primary Contact:</span> {selectedStudent.parents.find(p=>p.isPrimaryContact)?.user.profile.fullName} ({selectedStudent.parents.find(p=>p.isPrimaryContact)?.user.profile.phone})</div>
                        </div>
                     </div>
                )}
            </Modal>
        </div>
    );
};

export default StudentDirectory;
