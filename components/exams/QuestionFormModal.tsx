
import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import Icon from '../common/Icon';
import { Question, QuestionType } from '../../types';

interface QuestionFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (question: Omit<Question, 'id'> | Question) => Promise<void>;
    initialData?: Question;
    examId: string;
}

const QuestionFormModal: React.FC<QuestionFormModalProps> = ({ isOpen, onClose, onSave, initialData, examId }) => {
    const [text, setText] = useState('');
    const [type, setType] = useState<QuestionType>(QuestionType.MCQ);
    const [marks, setMarks] = useState(1);
    const [options, setOptions] = useState<{ id: string; text: string }[]>([
        { id: 'a', text: '' },
        { id: 'b', text: '' },
    ]);
    const [correctAnswer, setCorrectAnswer] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setText(initialData.text);
                setType(initialData.type);
                setMarks(initialData.marks);
                setOptions(initialData.options || [{ id: 'a', text: '' }, { id: 'b', text: '' }]);
                setCorrectAnswer(initialData.correctAnswer as string || '');
            } else {
                // Reset
                setText('');
                setType(QuestionType.MCQ);
                setMarks(1);
                setOptions([{ id: 'a', text: '' }, { id: 'b', text: '' }]);
                setCorrectAnswer('');
            }
        }
    }, [isOpen, initialData]);

    const handleAddOption = () => {
        const nextId = String.fromCharCode(97 + options.length); // a, b, c...
        setOptions([...options, { id: nextId, text: '' }]);
    };

    const handleRemoveOption = (index: number) => {
        const newOptions = options.filter((_, i) => i !== index);
        setOptions(newOptions);
    };

    const handleOptionChange = (index: number, val: string) => {
        const newOptions = [...options];
        newOptions[index].text = val;
        setOptions(newOptions);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        const payload: any = {
            text,
            type,
            marks,
            examId,
        };

        if (initialData) {
            payload.id = initialData.id;
        }

        if (type === QuestionType.MCQ) {
            payload.options = options;
            payload.correctAnswer = correctAnswer;
        } else if (type === QuestionType.TRUE_FALSE) {
            payload.options = [
                { id: 'true', text: 'True' },
                { id: 'false', text: 'False' }
            ];
            payload.correctAnswer = correctAnswer;
        } else if (type === QuestionType.SUBJECTIVE) {
            // Store reference answer in correctAnswer field for subjective questions
            payload.correctAnswer = correctAnswer;
        }

        try {
            await onSave(payload);
            onClose();
        } catch (error) {
            console.error("Failed to save question", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Question' : 'Add Question'} size="lg">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Question Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value as QuestionType)}
                        className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500"
                    >
                        <option value={QuestionType.MCQ}>Multiple Choice</option>
                        <option value={QuestionType.TRUE_FALSE}>True / False</option>
                        <option value={QuestionType.SUBJECTIVE}>Subjective / Theory</option>
                    </select>
                </div>

                <div className="w-full">
                    <label className="block text-sm font-medium text-gray-300 mb-1">Question Text</label>
                    <textarea
                        className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                        rows={3}
                        value={text}
                        onChange={e => setText(e.target.value)}
                        required
                        placeholder="Enter your question here..."
                    />
                </div>

                <Input 
                    label="Marks" 
                    type="number" 
                    min="1"
                    value={marks} 
                    onChange={e => setMarks(parseInt(e.target.value))} 
                    required 
                />

                {type === QuestionType.MCQ && (
                    <div className="space-y-3 bg-gray-700/30 p-4 rounded-lg border border-gray-600/50">
                        <label className="block text-sm font-medium text-gray-300">Options</label>
                        {options.map((option, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <input
                                    type="radio"
                                    name="correctAnswer"
                                    checked={correctAnswer === option.id}
                                    onChange={() => setCorrectAnswer(option.id)}
                                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 focus:ring-purple-500 cursor-pointer"
                                    title="Mark as correct answer"
                                />
                                <input
                                    type="text"
                                    value={option.text}
                                    onChange={(e) => handleOptionChange(index, e.target.value)}
                                    placeholder={`Option ${option.id.toUpperCase()}`}
                                    className="flex-1 p-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-purple-500"
                                    required
                                />
                                <button 
                                    type="button" 
                                    onClick={() => handleRemoveOption(index)}
                                    disabled={options.length <= 2}
                                    className="text-gray-500 hover:text-red-400 disabled:opacity-30"
                                >
                                    <Icon name="x" className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                        <button 
                            type="button" 
                            onClick={handleAddOption}
                            className="text-sm text-purple-400 hover:text-purple-300 flex items-center mt-2"
                        >
                            <Icon name="file-plus" className="w-4 h-4 mr-1" /> Add Option
                        </button>
                    </div>
                )}

                {type === QuestionType.TRUE_FALSE && (
                    <div className="space-y-3 bg-gray-700/30 p-4 rounded-lg border border-gray-600/50">
                        <label className="block text-sm font-medium text-gray-300">Correct Answer</label>
                         <div className="flex space-x-6">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="tfAnswer"
                                    value="true"
                                    checked={correctAnswer === 'true'}
                                    onChange={() => setCorrectAnswer('true')}
                                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-white">True</span>
                            </label>
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="tfAnswer"
                                    value="false"
                                    checked={correctAnswer === 'false'}
                                    onChange={() => setCorrectAnswer('false')}
                                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-white">False</span>
                            </label>
                         </div>
                    </div>
                )}

                {type === QuestionType.SUBJECTIVE && (
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Reference Answer / Key Points</label>
                        <textarea
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                            rows={4}
                            value={correctAnswer}
                            onChange={e => setCorrectAnswer(e.target.value)}
                            placeholder="Enter key points or a model answer for grading reference..."
                        />
                    </div>
                )}

                <div className="flex justify-end pt-4 space-x-3 border-t border-gray-700">
                    <Button variant="secondary" type="button" onClick={onClose} className="w-auto">Cancel</Button>
                    <Button type="submit" isLoading={isLoading} className="w-auto">{initialData ? 'Update Question' : 'Add Question'}</Button>
                </div>
            </form>
        </Modal>
    );
};

export default QuestionFormModal;
