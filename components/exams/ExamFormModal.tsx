
import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import { Exam, ExamStatus } from '../../types';

interface ExamFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (exam: Omit<Exam, 'id'> | Exam) => Promise<void>;
    initialData?: Exam;
}

const ExamFormModal: React.FC<ExamFormModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState<Partial<Exam>>({
        name: '',
        className: 'Grade 10',
        classId: 'cls-10',
        subjectName: 'Mathematics',
        subjectId: 'subj-1',
        date: new Date().toISOString().split('T')[0],
        startTime: '09:00',
        durationMinutes: 60,
        totalMarks: 100,
        status: ExamStatus.UPCOMING
    });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData(initialData);
            } else {
                setFormData({
                    name: '',
                    className: 'Grade 10',
                    classId: 'cls-10',
                    subjectName: 'Mathematics',
                    subjectId: 'subj-1',
                    date: new Date().toISOString().split('T')[0],
                    startTime: '09:00',
                    durationMinutes: 60,
                    totalMarks: 100,
                    status: ExamStatus.UPCOMING
                });
            }
        }
    }, [isOpen, initialData]);

    const handleChange = (field: keyof Exam, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await onSave(formData as Exam);
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const calculateEndTime = () => {
        if (!formData.startTime || !formData.durationMinutes) return '';
        const [hours, minutes] = formData.startTime.split(':').map(Number);
        const date = new Date();
        date.setHours(hours, minutes);
        date.setMinutes(date.getMinutes() + formData.durationMinutes);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Exam' : 'Schedule New Exam'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Exam Name" value={formData.name} onChange={e => handleChange('name', e.target.value)} required placeholder="e.g., Mid-Term Mathematics" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Class</label>
                        <select 
                            value={formData.classId} 
                            onChange={e => {
                                const text = e.target.options[e.target.selectedIndex].text;
                                setFormData(prev => ({ ...prev, classId: e.target.value, className: text }));
                            }}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="cls-10">Grade 10</option>
                            <option value="cls-11">Grade 11</option>
                            <option value="cls-12">Grade 12</option>
                        </select>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                         <select 
                            value={formData.subjectId} 
                            onChange={e => {
                                const text = e.target.options[e.target.selectedIndex].text;
                                setFormData(prev => ({ ...prev, subjectId: e.target.value, subjectName: text }));
                            }}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="subj-1">Mathematics</option>
                            <option value="subj-2">Physics</option>
                            <option value="subj-3">Chemistry</option>
                            <option value="subj-5">English</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <Input 
                        label="Exam Date" 
                        type="date" 
                        value={formData.date} 
                        onChange={e => handleChange('date', e.target.value)} 
                        required 
                        min={new Date().toISOString().split('T')[0]}
                     />
                     <Input 
                        label="Start Time" 
                        type="time" 
                        value={formData.startTime} 
                        onChange={e => handleChange('startTime', e.target.value)} 
                        required 
                     />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Input 
                            label="Duration (mins)" 
                            type="number" 
                            value={formData.durationMinutes} 
                            onChange={e => handleChange('durationMinutes', parseInt(e.target.value))} 
                            required 
                        />
                        <p className="text-xs text-purple-300 mt-1 text-right">
                            Ends at: {calculateEndTime()}
                        </p>
                    </div>
                    <Input label="Total Marks" type="number" value={formData.totalMarks} onChange={e => handleChange('totalMarks', parseInt(e.target.value))} required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Status</label>
                    <select 
                        value={formData.status} 
                        onChange={e => handleChange('status', e.target.value)}
                        className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500 capitalize"
                    >
                        {Object.values(ExamStatus).map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>
                
                <div className="flex justify-end pt-4 space-x-3 border-t border-gray-700">
                    <Button variant="secondary" type="button" onClick={onClose} className="w-auto">Cancel</Button>
                    <Button type="submit" isLoading={isLoading} className="w-auto">{initialData ? 'Update Exam' : 'Schedule Exam'}</Button>
                </div>
            </form>
        </Modal>
    )
}

export default ExamFormModal;
