import React, { useState, useEffect } from 'react';
import * as examService from '../../services/examService';
import { Exam, ExamStatus, ReportCardData } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import ReportCard from './ReportCard';
import OnlineExamPlayer from './OnlineExamPlayer';

const ExamAnalytics: React.FC = () => {
    const [exams, setExams] = useState<Exam[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [modalContent, setModalContent] = useState<'reportCard' | 'examPlayer' | null>(null);
    const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
    const [reportCardData, setReportCardData] = useState<ReportCardData | null>(null);

    useEffect(() => {
        const fetchExams = async () => {
            setIsLoading(true);
            const data = await examService.getExams();
            setExams(data);
            setIsLoading(false);
        };
        fetchExams();
    }, []);

    const handleViewResults = async (exam: Exam) => {
        // In a real app, you'd show a list of students. Here we fetch a mock report for the first student.
        const data = await examService.getReportCardData(exam.id, 'stu-1');
        if (data) {
            setReportCardData(data);
            setModalContent('reportCard');
        }
    };

    const handlePreviewExam = (exam: Exam) => {
        setSelectedExam(exam);
        setModalContent('examPlayer');
    };

    const closeModal = () => {
        setModalContent(null);
        setSelectedExam(null);
        setReportCardData(null);
    };

    const getStatusChip = (status: ExamStatus) => {
        const styles = {
            [ExamStatus.UPCOMING]: 'bg-blue-500/20 text-blue-300',
            [ExamStatus.LIVE]: 'bg-red-500/20 text-red-300 animate-pulse',
            [ExamStatus.COMPLETED]: 'bg-gray-500/20 text-gray-300',
            [ExamStatus.PUBLISHED]: 'bg-green-500/20 text-green-300',
            [ExamStatus.CANCELLED]: 'bg-yellow-500/20 text-yellow-300',
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${styles[status]}`}>{status}</span>;
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Exams Overview</h2>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard title="Upcoming Exams" value={exams.filter(e => e.status === ExamStatus.UPCOMING).length.toString()} />
                <KpiCard title="Results Published" value={exams.filter(e => e.status === ExamStatus.PUBLISHED).length.toString()} />
                <KpiCard title="Live Exams" value={exams.filter(e => e.status === ExamStatus.LIVE).length.toString()} />
                <KpiCard title="Avg. Performance" value="82%" />
            </div>
            {/* Exams Table */}
            <div className="bg-gray-700/50 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="p-4">Exam Name</th>
                            <th scope="col" className="p-4">Class</th>
                            <th scope="col" className="p-4">Subject</th>
                            <th scope="col" className="p-4">Date</th>
                            <th scope="col" className="p-4">Status</th>
                            <th scope="col" className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading && Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i} className="border-b border-gray-700 animate-pulse">
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/3"></div></td>
                                <td className="p-4"><div className="h-6 bg-gray-600 rounded w-full"></div></td>
                            </tr>
                        ))}
                        {!isLoading && exams.map(exam => (
                            <tr key={exam.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="p-4 font-medium text-white">{exam.name}</td>
                                <td className="p-4">{exam.className}</td>
                                <td className="p-4">{exam.subjectName}</td>
                                <td className="p-4">{exam.date}</td>
                                <td className="p-4">{getStatusChip(exam.status)}</td>
                                <td className="p-4">
                                    {(exam.status === ExamStatus.COMPLETED || exam.status === ExamStatus.PUBLISHED) &&
                                        <Button size="sm" variant="secondary" className="w-auto" onClick={() => handleViewResults(exam)}>View Results</Button>
                                    }
                                    {(exam.status === ExamStatus.UPCOMING || exam.status === ExamStatus.LIVE) &&
                                        <Button size="sm" variant="secondary" className="w-auto" onClick={() => handlePreviewExam(exam)}>Preview</Button>
                                    }
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <Modal isOpen={!!modalContent} onClose={closeModal} title={modalContent === 'reportCard' ? 'Student Report Card' : 'Online Exam Preview'} size="xl">
                {modalContent === 'reportCard' && reportCardData && <ReportCard data={reportCardData} />}
                {modalContent === 'examPlayer' && selectedExam && <OnlineExamPlayer exam={selectedExam} onFinish={closeModal}/>}
            </Modal>
        </div>
    );
};

interface KpiCardProps {
    title: string;
    value: string;
}
const KpiCard: React.FC<KpiCardProps> = ({ title, value }) => (
    <div className="bg-gray-700/50 p-4 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-white">{value}</p>
    </div>
);

export default ExamAnalytics;
