

import React, { useState } from 'react';
import TimetableManager from './TimetableManager';
import ClassManager from './ClassManager';
import SubjectManager from './SubjectManager';
import Icon from '../common/Icon';

type AcademicView = 'timetable' | 'classes' | 'subjects';

const AcademicDashboard: React.FC = () => {
    const [view, setView] = useState<AcademicView>('timetable');

    const renderContent = () => {
        switch (view) {
            case 'classes':
                return <ClassManager />;
            case 'subjects':
                return <SubjectManager />;
            case 'timetable':
            default:
                return <TimetableManager />;
        }
    };

    const tabs: { id: AcademicView, name: string, icon: 'calendar' | 'clipboard-list' | 'book-open' }[] = [
        { id: 'timetable', name: 'Timetable', icon: 'calendar' },
        { id: 'classes', name: 'Classes', icon: 'clipboard-list' },
        { id: 'subjects', name: 'Subjects', icon: 'book-open' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Academic Management</h1>

            <div className="bg-gray-800 rounded-lg">
                <div className="border-b border-gray-700">
                    <nav className="-mb-px flex flex-wrap space-x-2 sm:space-x-6 p-4" aria-label="Tabs">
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
                <div className="p-2 sm:p-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default AcademicDashboard;
