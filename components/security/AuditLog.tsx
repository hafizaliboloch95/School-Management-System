import React, { useState, useEffect, useCallback } from 'react';
import * as securityService from '../../services/securityService';
import { AuditLogEntry } from '../../types';
import Button from '../common/Button';

const AuditLog: React.FC = () => {
    const [logs, setLogs] = useState<AuditLogEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const fetchLogs = useCallback(async () => {
        setIsLoading(true);
        const { logs, total } = await securityService.getAuditLogs(page, limit);
        setLogs(logs);
        setTotal(total);
        setIsLoading(false);
    }, [page]);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);
    
    const totalPages = Math.ceil(total / limit);

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">System Audit Log</h2>
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th className="p-4">Timestamp</th>
                                <th className="p-4">User</th>
                                <th className="p-4">Action</th>
                                <th className="p-4">Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && Array.from({ length: limit }).map((_, i) => (
                                <tr key={i} className="border-b border-gray-700 animate-pulse">
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-full"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-full"></div></td>
                                </tr>
                            ))}
                            {!isLoading && logs.map(log => (
                                <tr key={log.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4">{new Date(log.timestamp).toLocaleString()}</td>
                                    <td className="p-4">
                                        <div className="font-medium text-white">{log.user.name}</div>
                                        <div className="text-xs text-gray-400">{log.user.role}</div>
                                    </td>
                                    <td className="p-4 font-semibold">{log.action}</td>
                                    <td className="p-4 text-gray-400">{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Showing {((page-1)*limit)+1}-{Math.min(page*limit, total)} of {total}</span>
                <div className="flex items-center space-x-2">
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p-1)} disabled={page === 1} className="w-auto">Previous</Button>
                    <span>Page {page} of {totalPages}</span>
                    <Button size="sm" variant="secondary" onClick={() => setPage(p => p+1)} disabled={page === totalPages} className="w-auto">Next</Button>
                </div>
            </div>
        </div>
    );
};

export default AuditLog;
