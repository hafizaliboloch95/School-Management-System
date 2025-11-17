
import React, { useState, useEffect } from 'react';
import * as hrService from '../../services/hrService';
import { StaffLeave } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

const LeaveManagement: React.FC = () => {
    const [leaves, setLeaves] = useState<StaffLeave[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [updatingLeaves, setUpdatingLeaves] = useState<string[]>([]);

    const fetchLeaves = async () => {
        setIsLoading(true);
        const data = await hrService.getLeaveApplications();
        setLeaves(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const handleUpdateLeave = async (leaveId: string, action: 'approve' | 'reject') => {
        setUpdatingLeaves(prev => [...prev, leaveId]);
        if (action === 'approve') {
            await hrService.approveLeave(leaveId);
        } else {
            await hrService.rejectLeave(leaveId);
        }
        setLeaves(prev => prev.filter(l => l.id !== leaveId));
        setUpdatingLeaves(prev => prev.filter(id => id !== leaveId));
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Pending Staff Leave Applications</h2>
            {isLoading && <p>Loading leave applications...</p>}
            {!isLoading && leaves.length === 0 && (
                <div className="text-center py-10 bg-gray-700/50 rounded-lg">
                    <p className="text-gray-400">No pending leave applications from staff.</p>
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {leaves.map(leave => (
                    <div key={leave.id} className="bg-gray-700/50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center space-x-3">
                            <img src={leave.staff.user.profile.photoUrl} alt={leave.staff.user.profile.fullName} className="w-12 h-12 rounded-full"/>
                            <div>
                                <p className="font-bold text-white">{leave.staff.user.profile.fullName}</p>
                                <p className="text-xs text-gray-400">{leave.staff.designationName}</p>
                            </div>
                        </div>
                        <div className="text-sm space-y-1">
                            <p><span className="font-semibold text-gray-400">Dates:</span> {leave.fromDate} to {leave.toDate}</p>
                            <p><span className="font-semibold text-gray-400">Type:</span> <span className="capitalize">{leave.leaveTypeName}</span></p>
                            <p className="text-gray-300 bg-gray-800 p-2 rounded-md">{leave.reason}</p>
                        </div>
                        <div className="flex space-x-2">
                             <Button size="sm" onClick={() => handleUpdateLeave(leave.id, 'approve')} isLoading={updatingLeaves.includes(leave.id)}>
                                <Icon name="check" className="w-4 h-4 mr-1"/> Approve
                             </Button>
                             <Button size="sm" variant="secondary" onClick={() => handleUpdateLeave(leave.id, 'reject')} isLoading={updatingLeaves.includes(leave.id)}>
                                 <Icon name="x" className="w-4 h-4 mr-1"/> Reject
                             </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LeaveManagement;
