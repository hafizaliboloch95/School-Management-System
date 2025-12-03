
import React, { useState, useEffect } from 'react';
import { Question, Exam } from '../../types';
import * as examService from '../../services/examService';
import Button from '../common/Button';
import Icon from '../common/Icon';
import { useToast } from '../common/Toast';
import QuestionFormModal from './QuestionFormModal';

const QuestionBankManager: React.FC = () => {
    const [exams, setExams] = useState<Exam[]>([]);
    const [selectedExamId, setSelectedExamId] = useState<string>('');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [isLoadingExams, setIsLoadingExams] = useState(true);
    const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<Question | undefined>(undefined);
    const { showToast, ToastComponent } = useToast();

    useEffect(() => {
        const fetchExams = async () => {
            setIsLoadingExams(true);
            const data = await examService.getExams();
            setExams(data);
            if (data.length > 0) {
                setSelectedExamId(data[0].id);
                // Automatically open the modal for the current exam as requested
                setEditingQuestion(undefined);
                setIsModalOpen(true);
            }
            setIsLoadingExams(false);
        };
        fetchExams();
    }, []);

    useEffect(() => {
        if (!selectedExamId) return;
        const fetchQuestions = async () => {
            setIsLoadingQuestions(true);
            const data = await examService.getQuestionBankForExam(selectedExamId);
            setQuestions(data);
            setIsLoadingQuestions(false);
        };
        fetchQuestions();
    }, [selectedExamId]);

    const handleAddQuestion = () => {
        setEditingQuestion(undefined);
        setIsModalOpen(true);
    };

    const handleEditQuestion = (question: Question) => {
        setEditingQuestion(question);
        setIsModalOpen(true);
    };

    const handleDeleteQuestion = async (questionId: string) => {
        if (!confirm("Are you sure you want to delete this question?")) return;
        
        try {
            await examService.deleteQuestion(questionId, selectedExamId);
            setQuestions(prev => prev.filter(q => q.id !== questionId));
            showToast("Question deleted successfully", "success");
        } catch (error) {
            showToast("Failed to delete question", "error");
        }
    };

    const handleSaveQuestion = async (questionData: Question | Omit<Question, 'id'>) => {
        try {
            if ('id' in questionData) {
                // Update
                const updated = await examService.updateQuestion(questionData as Question);
                setQuestions(prev => prev.map(q => q.id === updated.id ? updated : q));
                showToast("Question updated successfully", "success");
            } else {
                // Add
                const newQ = await examService.addQuestion(selectedExamId, questionData);
                setQuestions(prev => [...prev, newQ]);
                showToast("Question added successfully", "success");
            }
        } catch (error) {
            showToast("Failed to save question", "error");
        }
    };

    const getTypeBadge = (type: string) => {
        const styles: Record<string, string> = {
            'multiple_choice': 'bg-blue-500/20 text-blue-300',
            'true_false': 'bg-green-500/20 text-green-300',
            'subjective': 'bg-purple-500/20 text-purple-300',
        };
        return <span className={`px-2 py-0.5 rounded text-xs font-semibold capitalize ${styles[type] || 'bg-gray-600 text-gray-300'}`}>{type.replace('_', ' ')}</span>;
    }

    return (
        <div className="space-y-6">
            <ToastComponent />
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-xl font-semibold">Question Bank</h2>
                    <p className="text-sm text-gray-400">Manage questions for your exams</p>
                </div>
                <div className="flex space-x-2 w-full md:w-auto">
                    <select 
                        value={selectedExamId} 
                        onChange={(e) => setSelectedExamId(e.target.value)}
                        className="flex-1 md:flex-none bg-gray-700 border border-gray-600 rounded-md p-2.5 text-white focus:ring-2 focus:ring-purple-500"
                        disabled={isLoadingExams}
                    >
                        {exams.map(exam => <option key={exam.id} value={exam.id}>{exam.name}</option>)}
                    </select>
                    <Button onClick={handleAddQuestion} disabled={!selectedExamId} className="w-auto whitespace-nowrap">
                        <Icon name="file-plus" className="w-5 h-5 mr-2" /> Add Question
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                {isLoadingQuestions ? (
                    <div className="text-center py-12 text-gray-400">Loading questions...</div>
                ) : questions.length === 0 ? (
                    <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
                        <Icon name="book-open" className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400">No questions found for this exam.</p>
                        <button onClick={handleAddQuestion} className="text-purple-400 hover:text-purple-300 mt-2 font-medium">Add your first question</button>
                    </div>
                ) : (
                    questions.map((q, index) => (
                        <div key={q.id} className="bg-gray-800 border border-gray-700 p-4 rounded-lg hover:shadow-md transition-shadow group">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-gray-700 text-gray-300 w-6 h-6 flex items-center justify-center rounded text-xs font-bold">{index + 1}</span>
                                        {getTypeBadge(q.type)}
                                        <span className="text-xs text-gray-500 bg-gray-900/50 px-2 py-0.5 rounded">Marks: {q.marks}</span>
                                    </div>
                                    <p className="text-white font-medium text-lg">{q.text}</p>
                                    
                                    {q.type === 'multiple_choice' && q.options && (
                                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {q.options.map(opt => (
                                                <div key={opt.id} className={`text-sm px-3 py-1.5 rounded border ${opt.id === q.correctAnswer ? 'bg-green-900/20 border-green-600/50 text-green-300' : 'bg-gray-700/30 border-gray-600 text-gray-400'}`}>
                                                    <span className="font-bold mr-2 uppercase">{opt.id}.</span> {opt.text}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                     {q.type === 'true_false' && (
                                         <div className="mt-2 text-sm">
                                            Answer: <span className={`font-bold ${String(q.correctAnswer) === 'true' ? 'text-green-400' : 'text-red-400'}`}>{String(q.correctAnswer) === 'true' ? 'True' : 'False'}</span>
                                         </div>
                                     )}
                                     {q.type === 'subjective' && q.correctAnswer && (
                                         <div className="mt-2 text-sm text-gray-400 bg-gray-900/30 p-2 rounded">
                                             <span className="font-semibold text-purple-400">Ref:</span> {q.correctAnswer}
                                         </div>
                                     )}
                                </div>
                                <div className="flex flex-col space-y-2 ml-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleEditQuestion(q)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded text-blue-300" title="Edit">
                                        <Icon name="tool" className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDeleteQuestion(q.id)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded text-red-400" title="Delete">
                                        <Icon name="x" className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <QuestionFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveQuestion}
                initialData={editingQuestion}
                examId={selectedExamId}
            />
        </div>
    );
};

export default QuestionBankManager;
