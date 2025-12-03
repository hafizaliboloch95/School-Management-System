
import React, { useState, useEffect } from 'react';
import * as examService from '../../services/examService';
import { Exam, ExamStatus, ReportCardData } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import ReportCard from './ReportCard';
import OnlineExamPlayer from './OnlineExamPlayer';
import ExamFormModal from './ExamFormModal';
import Icon from '../common/Icon';
import { useToast } from '../common/Toast';

const ExamAnalytics: React.FC = () => {
    const [exams, setExams] = useState<Exam[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [modalContent, setModalContent] = useState<'reportCard' | 'examPlayer' | 'examForm' | null>(null);
    const [selectedExam, setSelectedExam] = useState<Exam | undefined>(undefined);
    const [reportCardData, setReportCardData] = useState<ReportCardData | null>(null);
    const { showToast, ToastComponent } = useToast();

    const fetchExams = async () => {
        setIsLoading(true);
        const data = await examService.getExams();
        setExams(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchExams();
    }, []);

    const handleViewResults = async (exam: Exam) => {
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

    const handleCreateExam = () => {
        setSelectedExam(undefined);
        setModalContent('examForm');
    };

    const handleEditExam = (exam: Exam) => {
        setSelectedExam(exam);
        setModalContent('examForm');
    };

    const handleSaveExam = async (exam: Exam | Omit<Exam, 'id'>) => {
        try {
            if ('id' in exam) {
                await examService.updateExam(exam as Exam);
                showToast('Exam updated successfully', 'success');
            } else {
                await examService.createExam(exam);
                showToast('Exam created successfully', 'success');
            }
            fetchExams();
        } catch (error) {
            showToast('Failed to save exam', 'error');
        }
    };

    const handleDeleteExam = async (examId: string) => {
        if (window.confirm('Are you sure you want to delete this exam? This will delete all associated questions.')) {
            try {
                await examService.deleteExam(examId);
                showToast('Exam deleted successfully', 'success');
                fetchExams();
            } catch (error) {
                showToast('Failed to delete exam', 'error');
            }
        }
    };

    const closeModal = () => {
        setModalContent(null);
        setSelectedExam(undefined);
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
            <ToastComponent />
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Exams Overview</h2>
                <Button onClick={handleCreateExam} className="w-auto">
                    <Icon name="file-plus" className="w-5 h-5 mr-2" /> Schedule New Exam
                </Button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard title="Upcoming Exams" value={exams.filter(e => e.status === ExamStatus.UPCOMING).length.toString()} />
                <KpiCard title="Results Published" value={exams.filter(e => e.status === ExamStatus.PUBLISHED).length.toString()} />
                <KpiCard title="Live Exams" value={exams.filter(e => e.status === ExamStatus.LIVE).length.toString()} />
                <KpiCard title="Avg. Performance" value="82%" />
            </div>
            {/* Exams Table */}
            <div className="bg-gray-700/50 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="p-4">Exam Name</th>
                                <th scope="col" className="p-4">Class</th>
                                <th scope="col" className="p-4">Subject</th>
                                <th scope="col" className="p-4">Date & Time</th>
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
                                    <td className="p-4">
                                        <div>{exam.date}</div>
                                        <div className="text-xs text-gray-500">{exam.startTime} ({exam.durationMinutes} mins)</div>
                                    </td>
                                    <td className="p-4">{getStatusChip(exam.status)}</td>
                                    <td className="p-4 flex items-center space-x-2">
                                        {(exam.status === ExamStatus.COMPLETED || exam.status === ExamStatus.PUBLISHED) &&
                                            <Button size="sm" variant="secondary" className="w-auto" onClick={() => handleViewResults(exam)}>Results</Button>
                                        }
                                        {(exam.status === ExamStatus.UPCOMING || exam.status === ExamStatus.LIVE) &&
                                            <Button size="sm" variant="secondary" className="w-auto" onClick={() => handlePreviewExam(exam)}>Preview</Button>
                                        }
                                        <button onClick={() => handleEditExam(exam)} className="p-2 text-gray-400 hover:text-white" title="Edit">
                                            <Icon name="tool" className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDeleteExam(exam.id)} className="p-2 text-gray-400 hover:text-red-400" title="Delete">
                                            <Icon name="x" className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <Modal isOpen={!!modalContent} onClose={closeModal} title={modalContent === 'reportCard' ? 'Student Report Card' : (modalContent === 'examPlayer' ? 'Online Exam Preview' : '')} size="xl">
                {modalContent === 'reportCard' && reportCardData && <ReportCard data={reportCardData} />}
                {modalContent === 'examPlayer' && selectedExam && <OnlineExamPlayer exam={selectedExam} onFinish={closeModal}/>}
            </Modal>

            {modalContent === 'examForm' && (
                <ExamFormModal 
                    isOpen={true} 
                    onClose={closeModal} 
                    onSave={handleSaveExam} 
                    initialData={selectedExam}
                />
            )}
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
