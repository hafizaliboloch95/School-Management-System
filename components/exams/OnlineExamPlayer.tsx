import React, { useState, useEffect, useCallback } from 'react';
import { Exam, Question, QuestionState } from '../../types';
import * as examService from '../../services/examService';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Modal from '../common/Modal';

interface OnlineExamPlayerProps {
  exam: Exam;
  onFinish: () => void;
}

const OnlineExamPlayer: React.FC<OnlineExamPlayerProps> = ({ exam, onFinish }) => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [questionStates, setQuestionStates] = useState<Record<string, QuestionState>>({});
    const [timeLeft, setTimeLeft] = useState(exam.durationMinutes * 60);
    const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            setIsLoading(true);
            const data = await examService.getQuestionBankForExam(exam.id);
            setQuestions(data);
            // Initialize states
            const initialStates: Record<string, QuestionState> = {};
            data.forEach(q => { initialStates[q.id] = QuestionState.NOT_ANSWERED; });
            setQuestionStates(initialStates);
            setIsLoading(false);
        };
        fetchQuestions();
    }, [exam.id]);

    const handleSubmit = useCallback(() => {
        console.log("Exam Submitted!", { answers });
        onFinish();
    }, [answers, onFinish]);

    useEffect(() => {
        if (isLoading) return;
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isLoading, handleSubmit]);

    const handleAnswerChange = (questionId: string, answer: any) => {
        setAnswers(prev => ({ ...prev, [questionId]: answer }));
        setQuestionStates(prev => ({ ...prev, [questionId]: QuestionState.ANSWERED }));
    };

    const handleMarkForReview = (questionId: string) => {
        setQuestionStates(prev => ({ ...prev, [questionId]: QuestionState.MARKED_FOR_REVIEW }));
    };

    const currentQuestion = questions[currentQuestionIndex];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    if (isLoading) {
        return <div className="text-center p-10">Loading Exam...</div>;
    }

    const answeredCount = Object.values(questionStates).filter(s => s === QuestionState.ANSWERED).length;
    const reviewCount = Object.values(questionStates).filter(s => s === QuestionState.MARKED_FOR_REVIEW).length;

    return (
        <div className="flex flex-col md:flex-row gap-4 h-[80vh]">
            {/* Left Panel - Question */}
            <div className="flex-1 bg-gray-800 p-4 rounded-lg flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Question {currentQuestionIndex + 1} of {questions.length}</h3>
                    <span className="text-sm bg-purple-600/50 px-2 py-1 rounded">Marks: {currentQuestion.marks}</span>
                </div>
                <div className="flex-grow overflow-y-auto pr-2">
                    <p className="text-white text-md mb-4">{currentQuestion.text}</p>
                    {currentQuestion.type === 'multiple_choice' && (
                        <div className="space-y-3">
                            {currentQuestion.options?.map(option => (
                                <label key={option.id} className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${answers[currentQuestion.id] === option.id ? 'bg-purple-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                                    <input
                                        type="radio"
                                        name={currentQuestion.id}
                                        value={option.id}
                                        checked={answers[currentQuestion.id] === option.id}
                                        onChange={() => handleAnswerChange(currentQuestion.id, option.id)}
                                        className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 focus:ring-purple-500"
                                    />
                                    <span className="ml-3 text-white">{option.text}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>
                 <div className="flex justify-between mt-4 border-t border-gray-700 pt-4">
                    <Button variant="secondary" onClick={() => handleMarkForReview(currentQuestion.id)}>Mark for Review</Button>
                    <div className="flex space-x-2">
                        <Button variant="secondary" onClick={() => setCurrentQuestionIndex(p => Math.max(0, p - 1))} disabled={currentQuestionIndex === 0}>Previous</Button>
                        <Button onClick={() => setCurrentQuestionIndex(p => Math.min(questions.length - 1, p + 1))} disabled={currentQuestionIndex === questions.length - 1}>Next</Button>
                    </div>
                </div>
            </div>

            {/* Right Panel - Info & Palette */}
            <div className="md:w-64 bg-gray-800 p-4 rounded-lg flex flex-col">
                <div className="text-center">
                    <h2 className="text-lg font-bold">{exam.name}</h2>
                    <div className="my-4 text-3xl font-mono p-2 bg-gray-900 rounded-lg text-red-400">
                        <Icon name="clock" className="w-6 h-6 inline-block mr-2" />
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </div>
                </div>
                <p className="text-sm text-gray-400 mb-2">Question Palette</p>
                <div className="flex-grow grid grid-cols-5 gap-2 overflow-y-auto pr-2 max-h-48 md:max-h-full">
                    {questions.map((q, index) => {
                        const state = questionStates[q.id];
                        let bgColor = 'bg-gray-700 hover:bg-gray-600';
                        if (state === QuestionState.ANSWERED) bgColor = 'bg-green-600 hover:bg-green-700';
                        if (state === QuestionState.MARKED_FOR_REVIEW) bgColor = 'bg-yellow-500 hover:bg-yellow-600';
                        if (index === currentQuestionIndex) bgColor += ' ring-2 ring-purple-400';
                        
                        return (
                            <button key={q.id} onClick={() => setCurrentQuestionIndex(index)}
                                className={`w-10 h-10 rounded text-white font-semibold flex items-center justify-center transition-colors ${bgColor}`}>
                                {index + 1}
                            </button>
                        );
                    })}
                </div>
                <div className="mt-4 border-t border-gray-700 pt-2 text-xs text-gray-400 space-y-1">
                    <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-green-600 mr-2"></span>Answered</div>
                    <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>Marked for Review</div>
                    <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-gray-700 mr-2"></span>Not Answered</div>
                </div>
                <Button onClick={() => setIsSubmitModalOpen(true)} className="mt-4">Submit Exam</Button>
            </div>
            
            <Modal isOpen={isSubmitModalOpen} onClose={() => setIsSubmitModalOpen(false)} title="Confirm Submission">
                <div className="text-gray-300">
                    <p className="mb-4">Are you sure you want to submit your exam?</p>
                    <ul className="list-disc pl-5 mb-6 space-y-1">
                        <li>Answered Questions: <span className="font-bold text-green-400">{answeredCount}</span></li>
                        <li>Marked for Review: <span className="font-bold text-yellow-400">{reviewCount}</span></li>
                        <li>Not Answered: <span className="font-bold text-red-400">{questions.length - answeredCount}</span></li>
                    </ul>
                    <div className="flex justify-end space-x-2">
                        <Button variant="secondary" onClick={() => setIsSubmitModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSubmit}>Submit</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default OnlineExamPlayer;
