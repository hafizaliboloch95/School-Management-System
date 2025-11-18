
import React, { useState, useEffect } from 'react';
import { Student } from '../../types';
import * as studentService from '../../services/studentService';
import Button from '../common/Button';
import Icon from '../common/Icon';
import IDCard from './IDCard';
import Modal from '../common/Modal';

interface StudentProfileProps {
  studentId: string;
  onBack: () => void;
  // FIX: Added isParentView to allow for different rendering logic, e.g., for parents.
  isParentView?: boolean;
}

const StudentProfile: React.FC<StudentProfileProps> = ({ studentId, onBack, isParentView = false }) => {
    const [student, setStudent] = useState<Student | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [isIdCardVisible, setIsIdCardVisible] = useState(false);

    useEffect(() => {
        const fetchStudent = async () => {
            setIsLoading(true);
            try {
                const data = await studentService.getStudentById(studentId);
                setStudent(data);
            } catch (error) {
                console.error("Failed to fetch student details:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchStudent();
    }, [studentId]);

    if (isLoading) {
        return <div className="text-center p-10">Loading student profile...</div>;
    }

    if (!student) {
        return <div className="text-center p-10 text-red-400">Failed to load student profile.</div>;
    }

    const tabs = ['overview', 'documents', 'disciplinary'];

    const renderContent = () => {
        switch (activeTab) {
            case 'documents':
                return <div>Document details here...</div>;
            case 'disciplinary':
                return <div>Disciplinary records here...</div>;
            case 'overview':
            default:
                return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <InfoItem label="Admission No." value={student.admissionNumber} />
                        <InfoItem label="Class" value={`${student.className}-${student.sectionName}`} />
                        <InfoItem label="Roll No." value={student.rollNumber.toString()} />
                        <InfoItem label="Date of Birth" value={student.dateOfBirth} />
                        <InfoItem label="Blood Group" value={student.bloodGroup} />
                        <InfoItem label="Nationality" value={student.nationality} />
                        <div className="md:col-span-3"><h4 className="font-bold text-lg mb-2 mt-4 text-purple-300">Parent Information</h4></div>
                        {student.parents.map(p => (
                             <React.Fragment key={p.parentId}>
                                <InfoItem label={`Name (${p.relationship})`} value={p.user.profile.fullName} />
                                <InfoItem label="Phone" value={p.user.profile.phone} />
                                <InfoItem label="Email" value={p.user.email} />
                             </React.Fragment>
                        ))}
                    </div>
                );
        }
    };

    return (
        <div className="space-y-6">
            {!isParentView && (
                <button onClick={onBack} className="flex items-center space-x-2 text-purple-400 hover:text-purple-300">
                    <Icon name="arrow-right" className="w-5 h-5 transform rotate-180" />
                    <span>Back to Directory</span>
                </button>
            )}

            <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
                    <img src={student.user.profile.photoUrl} alt={student.user.profile.fullName} className="w-24 h-24 rounded-full border-4 border-purple-500" />
                    <div className="flex-1 mt-4 md:mt-0">
                        <h1 className="text-3xl font-bold">{student.user.profile.fullName}</h1>
                        <p className="text-gray-400">{student.user.email}</p>
                    </div>
                    <div className="flex space-x-2 mt-4 md:mt-0">
                        <Button variant="secondary" onClick={() => setIsIdCardVisible(true)}>Generate ID Card</Button>
                        <Button>Edit Profile</Button>
                    </div>
                </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
                <div className="border-b border-gray-700 mb-4">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`${
                                    activeTab === tab
                                        ? 'border-purple-500 text-purple-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>
                {renderContent()}
            </div>

            <Modal isOpen={isIdCardVisible} onClose={() => setIsIdCardVisible(false)} title="Student ID Card" size="sm">
                <IDCard student={student} />
            </Modal>
        </div>
    );
};


const InfoItem: React.FC<{label: string, value: string}> = ({ label, value }) => (
    <div className="bg-gray-700/50 p-3 rounded-md">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="font-semibold text-white">{value}</p>
    </div>
);

export default StudentProfile;
