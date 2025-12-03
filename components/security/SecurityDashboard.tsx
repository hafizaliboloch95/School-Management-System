
import React, { useState } from 'react';
import Icon from '../common/Icon';
import ActiveSessions from './ActiveSessions';
import AuditLog from './AuditLog';
import { User } from '../../types';

type SecurityView = 'sessions' | 'logs';

interface SecurityDashboardProps {
    user: User;
}

const SecurityDashboard: React.FC<SecurityDashboardProps> = ({ user }) => {
    const [view, setView] = useState<SecurityView>('sessions');

    const renderContent = () => {
        switch (view) {
            case 'logs':
                return <AuditLog />;
            case 'sessions':
            default:
                return <ActiveSessions currentUser={user} />;
        }
    };

    const tabs: { id: SecurityView, name: string, icon: 'shield' | 'file-text' }[] = [
        { id: 'sessions', name: 'Active Sessions', icon: 'shield' },
        { id: 'logs', name: 'Audit Log', icon: 'file-text' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Security & Compliance</h1>

            <div className="bg-gray-800 rounded-lg">
                <div className="border-b border-gray-700">
                    <nav className="-mb-px flex space-x-6 p-4 overflow-x-auto" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setView(tab.id)}
                                className={`flex items-center space-x-2 rounded-md py-2 px-4 text-sm font-medium transition-colors whitespace-nowrap ${
                                    view === tab.id
                                        ? 'bg-purple-600/20 text-purple-300'
                                        : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
                                }`}
                            >
                                <Icon name={tab.icon} className="w-5 h-5" />
                                <span>{tab.name}</span>
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="p-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default SecurityDashboard;
