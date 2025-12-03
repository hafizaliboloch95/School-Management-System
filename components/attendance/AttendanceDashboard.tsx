
import React, { useState } from 'react';
import DailyAttendanceMarker from './DailyAttendanceMarker';
import LeaveManager from './LeaveManager';
import AttendanceAnalytics from './AttendanceAnalytics';
import StudentAttendanceHistory from './StudentAttendanceHistory';
import Icon from '../common/Icon';

type AttendanceView = 'daily' | 'leaves' | 'analytics' | 'history';

const AttendanceDashboard: React.FC = () => {
    const [view, setView] = useState<AttendanceView>('analytics');

    const renderContent = () => {
        switch (view) {
            case 'daily':
                return <DailyAttendanceMarker />;
            case 'leaves':
                return <LeaveManager />;
            case 'history':
                return <StudentAttendanceHistory />;
            case 'analytics':
            default:
                return <AttendanceAnalytics />;
        }
    };

    const tabs: { id: AttendanceView, name: string, icon: 'check-circle' | 'file-text' | 'pie-chart' | 'user' }[] = [
        { id: 'analytics', name: 'Analytics', icon: 'pie-chart' },
        { id: 'daily', name: 'Daily Marking', icon: 'check-circle' },
        { id: 'history', name: 'Student History', icon: 'user' },
        { id: 'leaves', name: 'Leave Management', icon: 'file-text' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Attendance Management</h1>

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

export default AttendanceDashboard;
