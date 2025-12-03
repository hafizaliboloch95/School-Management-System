
import React, { useState } from 'react';
import Icon from '../common/Icon';
import ExamAnalytics from './ExamAnalytics';
import QuestionBankManager from './QuestionBankManager';

type ExamsView = 'analytics' | 'questionBank';

const ExamsDashboard: React.FC = () => {
    const [view, setView] = useState<ExamsView>('analytics');

    const renderContent = () => {
        switch (view) {
            case 'questionBank':
                return <QuestionBankManager />;
            case 'analytics':
            default:
                return <ExamAnalytics />;
        }
    };

    const tabs: { id: ExamsView, name: string, icon: 'pie-chart' | 'clipboard-list' }[] = [
        { id: 'analytics', name: 'Analytics & Reports', icon: 'pie-chart' },
        { id: 'questionBank', name: 'Question Bank', icon: 'clipboard-list' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Examination Management</h1>

            <div className="bg-gray-800 rounded-lg">
                <div className="border-b border-gray-700">
                    <nav className="-mb-px flex space-x-6 p-4" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setView(tab.id)}
                                className={`flex items-center space-x-2 rounded-md py-2 px-4 text-sm font-medium transition-colors ${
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

export default ExamsDashboard;