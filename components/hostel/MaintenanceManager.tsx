
import React, { useState, useEffect } from 'react';
import * as hostelService from '../../services/hostelService';
import { MaintenanceRequest } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';

const MaintenanceManager: React.FC = () => {
    const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Form state
    const [newRequest, setNewRequest] = useState({ roomNumber: '', issueType: '', description: '', priority: 'medium' });

    const fetchRequests = async () => {
        setIsLoading(true);
        const data = await hostelService.getMaintenanceRequests();
        setRequests(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleAddRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        await hostelService.createMaintenanceRequest({
            hostelId: 'h-1',
            roomNumber: newRequest.roomNumber,
            issueType: newRequest.issueType,
            description: newRequest.description,
            priority: newRequest.priority as any
        });
        setIsModalOpen(false);
        setNewRequest({ roomNumber: '', issueType: '', description: '', priority: 'medium' });
        fetchRequests();
    };

    const getPriorityColor = (priority: string) => {
        switch(priority) {
            case 'urgent': return 'text-red-500 bg-red-500/10 border-red-500';
            case 'high': return 'text-orange-500 bg-orange-500/10 border-orange-500';
            case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500';
            default: return 'text-blue-500 bg-blue-500/10 border-blue-500';
        }
    };

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'completed': return 'text-green-400';
            case 'in_progress': return 'text-blue-400';
            default: return 'text-gray-400';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Maintenance Requests</h2>
                <Button onClick={() => setIsModalOpen(true)} className="w-auto">
                    Report Issue
                </Button>
            </div>

            <div className="space-y-4">
                {isLoading && <p className="text-center">Loading...</p>}
                {!isLoading && requests.map(req => (
                    <div key={req.id} className="bg-gray-800 border border-gray-700 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                                <span className="font-bold text-white text-lg">{req.issueType}</span>
                                <span className={`text-xs px-2 py-0.5 rounded border uppercase font-bold ${getPriorityColor(req.priority)}`}>{req.priority}</span>
                            </div>
                            <p className="text-gray-400 text-sm mb-1">{req.description}</p>
                            <p className="text-xs text-gray-500">Room: <span className="text-gray-300">{req.roomNumber}</span> • Reported: {req.reportedDate}</p>
                        </div>
                        <div className="flex items-center gap-4">
                             <span className={`text-sm font-medium capitalize ${getStatusColor(req.status)}`}>{req.status.replace('_', ' ')}</span>
                             {req.status !== 'completed' && (
                                 <button className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded text-white transition">Update Status</button>
                             )}
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report Maintenance Issue">
                <form onSubmit={handleAddRequest} className="space-y-4">
                    <Input label="Room Number" value={newRequest.roomNumber} onChange={e => setNewRequest({...newRequest, roomNumber: e.target.value})} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Issue Type</label>
                        <select 
                            value={newRequest.issueType} 
                            onChange={e => setNewRequest({...newRequest, issueType: e.target.value})}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            required
                        >
                            <option value="">Select Type</option>
                            <option value="Electrical">Electrical</option>
                            <option value="Plumbing">Plumbing</option>
                            <option value="Carpentry">Carpentry</option>
                            <option value="Cleaning">Cleaning</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Priority</label>
                        <select 
                            value={newRequest.priority} 
                            onChange={e => setNewRequest({...newRequest, priority: e.target.value})}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                      <textarea
                          className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                          rows={3}
                          value={newRequest.description}
                          onChange={e => setNewRequest({...newRequest, description: e.target.value})}
                          required
                      />
                    </div>
                    <div className="pt-2">
                        <Button type="submit">Submit Request</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default MaintenanceManager;
