
import React, { useState, useEffect } from 'react';
import * as securityService from '../../services/securityService';
import { ActiveSession, User } from '../../types';
import Button from '../common/Button';

interface ActiveSessionsProps {
    currentUser: User;
}

const ActiveSessions: React.FC<ActiveSessionsProps> = ({ currentUser }) => {
    const [sessions, setSessions] = useState<ActiveSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showOnlyMine, setShowOnlyMine] = useState(false);

    const fetchSessions = async () => {
        setIsLoading(true);
        const data = await securityService.getActiveSessions(currentUser.id);
        setSessions(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchSessions();
    }, [currentUser.id]);

    const handleTerminate = async (sessionId: string) => {
        await securityService.terminateSession(sessionId);
        setSessions(prev => prev.filter(s => s.id !== sessionId));
    };

    const filteredSessions = showOnlyMine 
        ? sessions.filter(s => s.userId === currentUser.id) 
        : sessions;

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Active User Sessions</h2>
                <div className="flex items-center space-x-2 bg-gray-700 p-1.5 rounded-lg">
                    <button 
                        onClick={() => setShowOnlyMine(false)} 
                        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${!showOnlyMine ? 'bg-gray-600 text-white font-medium' : 'text-gray-400 hover:text-gray-200'}`}
                    >
                        All Users
                    </button>
                    <button 
                        onClick={() => setShowOnlyMine(true)} 
                        className={`px-3 py-1.5 text-sm rounded-md transition-colors ${showOnlyMine ? 'bg-purple-600 text-white font-medium' : 'text-gray-400 hover:text-gray-200'}`}
                    >
                        My Sessions
                    </button>
                </div>
            </div>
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
                            {!isLoading && filteredSessions.map(session => (
                                <tr key={session.id} className={`border-b border-gray-700 hover:bg-gray-700/50 ${session.isCurrent ? 'bg-purple-900/20' : ''}`}>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="font-medium text-white">{session.user.name}</div>
                                            {session.isCurrent && <span className="px-1.5 py-0.5 rounded text-[10px] bg-purple-600 text-white font-bold">YOU</span>}
                                        </div>
                                        <div className="text-xs text-gray-400">{session.user.role}</div>
                                    </td>
                                    <td className="p-4">{session.device}</td>
                                    <td className="p-4">{session.location}</td>
                                    <td className="p-4">{new Date(session.loginTime).toLocaleString()}</td>
                                    <td className="p-4 font-mono">{session.ipAddress}</td>
                                    <td className="p-4">
                                        <Button 
                                            size="sm" 
                                            variant="secondary" 
                                            className={`${session.isCurrent ? 'opacity-50 cursor-not-allowed' : 'bg-red-500/20 text-red-300 hover:bg-red-500/40'} w-auto`} 
                                            onClick={() => !session.isCurrent && handleTerminate(session.id)}
                                            disabled={!!session.isCurrent}
                                        >
                                            {session.isCurrent ? 'Current' : 'Terminate'}
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {!isLoading && filteredSessions.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        No active sessions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ActiveSessions;
