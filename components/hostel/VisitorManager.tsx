
import React, { useState, useEffect } from 'react';
import * as hostelService from '../../services/hostelService';
import { VisitorLogEntry } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Modal from '../common/Modal';
import Input from '../common/Input';

const VisitorManager: React.FC = () => {
    const [visitors, setVisitors] = useState<VisitorLogEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Form state
    const [newVisitor, setNewVisitor] = useState({ visitorName: '', studentName: '', relation: '', purpose: '' });

    const fetchVisitors = async () => {
        setIsLoading(true);
        const data = await hostelService.getVisitorLog();
        setVisitors(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchVisitors();
    }, []);

    const handleCheckOut = async (id: string) => {
        await hostelService.checkoutVisitor(id);
        fetchVisitors(); // Refresh
    };

    const handleAddVisitor = async (e: React.FormEvent) => {
        e.preventDefault();
        await hostelService.logVisitor({
            visitorName: newVisitor.visitorName,
            studentId: 'stu-temp', // Mock ID
            studentName: newVisitor.studentName,
            relation: newVisitor.relation,
            purpose: newVisitor.purpose,
            checkInTime: new Date().toISOString()
        });
        setIsModalOpen(false);
        setNewVisitor({ visitorName: '', studentName: '', relation: '', purpose: '' });
        fetchVisitors();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Visitor Log</h2>
                <Button onClick={() => setIsModalOpen(true)} className="w-auto">
                    <Icon name="user" className="w-4 h-4 mr-2" /> New Visitor
                </Button>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th className="p-4">Visitor</th>
                            <th className="p-4">Student</th>
                            <th className="p-4">Relation</th>
                            <th className="p-4">Check-In</th>
                            <th className="p-4">Check-Out</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {isLoading && <tr><td colSpan={6} className="p-4 text-center">Loading...</td></tr>}
                        {!isLoading && visitors.map(visitor => (
                            <tr key={visitor.id} className="hover:bg-gray-700/30">
                                <td className="p-4 font-medium text-white">{visitor.visitorName}</td>
                                <td className="p-4">{visitor.studentName}</td>
                                <td className="p-4">{visitor.relation}</td>
                                <td className="p-4 text-green-400">{new Date(visitor.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                                <td className="p-4 text-red-400">
                                    {visitor.checkOutTime ? new Date(visitor.checkOutTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '-'}
                                </td>
                                <td className="p-4">
                                    {!visitor.checkOutTime && (
                                        <button 
                                            onClick={() => handleCheckOut(visitor.id)}
                                            className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded border border-red-500 hover:bg-red-500 hover:text-white transition"
                                        >
                                            Check Out
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log New Visitor">
                <form onSubmit={handleAddVisitor} className="space-y-4">
                    <Input label="Visitor Name" value={newVisitor.visitorName} onChange={e => setNewVisitor({...newVisitor, visitorName: e.target.value})} required />
                    <Input label="Student Name" value={newVisitor.studentName} onChange={e => setNewVisitor({...newVisitor, studentName: e.target.value})} required />
                    <Input label="Relation" value={newVisitor.relation} onChange={e => setNewVisitor({...newVisitor, relation: e.target.value})} required />
                    <Input label="Purpose" value={newVisitor.purpose} onChange={e => setNewVisitor({...newVisitor, purpose: e.target.value})} required />
                    <div className="pt-2">
                        <Button type="submit">Log Entry</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default VisitorManager;
