

import React, { useState } from 'react';
import StaffDirectory from './StaffDirectory';
import PayrollManager from './PayrollManager';
import LeaveManagement from './LeaveManagement';
import Icon from '../common/Icon';

type HRView = 'directory' | 'payroll' | 'leaves';

const HRDashboard: React.FC = () => {
    const [view, setView] = useState<HRView>('payroll');

    const renderContent = () => {
        switch (view) {
            case 'directory':
                return <StaffDirectory />;
            case 'leaves':
                return <LeaveManagement />;
            case 'payroll':
            default:
                return <PayrollManager />;
        }
    };

    const tabs: { id: HRView, name: string, icon: 'users' | 'dollar-sign' | 'file-text' }[] = [
        { id: 'directory', name: 'Staff Directory', icon: 'users' },
        { id: 'payroll', name: 'Payroll', icon: 'dollar-sign' },
        { id: 'leaves', name: 'Leave Management', icon: 'file-text' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Human Resource Management</h1>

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
                <div className="p-2 sm:p-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default HRDashboard;
