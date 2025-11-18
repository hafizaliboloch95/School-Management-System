import React, { useState, useEffect } from 'react';
import * as securityService from '../../services/securityService';
import { ActiveSession } from '../../types';
import Button from '../common/Button';

const ActiveSessions: React.FC = () => {
    const [sessions, setSessions] = useState<ActiveSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchSessions = async () => {
        setIsLoading(true);
        const data = await securityService.getActiveSessions();
        setSessions(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchSessions();
    }, []);

    const handleTerminate = async (sessionId: string) => {
        await securityService.terminateSession(sessionId);
        setSessions(prev => prev.filter(s => s.id !== sessionId));
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Active User Sessions</h2>
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th className="p-4">User</th>
                                <th className="p-4">Device</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Login Time</th>
                                <th className="p-4">IP Address</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className="border-b border-gray-700 animate-pulse">
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-full"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-full"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-8 bg-gray-600 rounded w-full"></div></td>
                                </tr>
                            ))}
                            {!isLoading && sessions.map(session => (
                                <tr key={session.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4">
                                        <div className="font-medium text-white">{session.user.name}</div>
                                        <div className="text-xs text-gray-400">{session.user.role}</div>
                                    </td>
                                    <td className="p-4">{session.device}</td>
                                    <td className="p-4">{session.location}</td>
                                    <td className="p-4">{new Date(session.loginTime).toLocaleString()}</td>
                                    <td className="p-4 font-mono">{session.ipAddress}</td>
                                    <td className="p-4">
                                        <Button size="sm" variant="secondary" className="bg-red-500/20 text-red-300 hover:bg-red-500/40 w-auto" onClick={() => handleTerminate(session.id)}>
                                            Terminate
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ActiveSessions;
