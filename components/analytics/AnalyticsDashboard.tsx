import React, { useState } from 'react';
import Icon from '../common/Icon';
import StudentPerformanceAnalytics from './StudentPerformanceAnalytics';

type AnalyticsView = 'student' | 'financial' | 'operational';

const AnalyticsDashboard: React.FC = () => {
    const [view, setView] = useState<AnalyticsView>('student');

    const renderContent = () => {
        switch (view) {
            case 'financial':
                return <div className="text-center p-10">Financial Analytics coming soon.</div>;
            case 'operational':
                return <div className="text-center p-10">Operational Analytics coming soon.</div>;
            case 'student':
            default:
                return <StudentPerformanceAnalytics />;
        }
    };

    const tabs: { id: AnalyticsView, name: string, icon: 'users' | 'dollar-sign' | 'briefcase' }[] = [
        { id: 'student', name: 'Student Performance', icon: 'users' },
        { id: 'financial', name: 'Financial Insights', icon: 'dollar-sign' },
        { id: 'operational', name: 'Operational Efficiency', icon: 'briefcase' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Analytics Engine</h1>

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

export default AnalyticsDashboard;