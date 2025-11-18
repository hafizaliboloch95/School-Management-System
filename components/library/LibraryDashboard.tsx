

import React, { useState } from 'react';
import Icon from '../common/Icon';
import LibrarianAnalytics from './LibrarianAnalytics';
import BookCatalog from './BookCatalog';
import CirculationDesk from './CirculationDesk';

type LibraryView = 'analytics' | 'catalog' | 'circulation';

const LibraryDashboard: React.FC = () => {
    const [view, setView] = useState<LibraryView>('analytics');

    const renderContent = () => {
        switch (view) {
            case 'catalog':
                return <BookCatalog />;
            case 'circulation':
                return <CirculationDesk />;
            case 'analytics':
            default:
                return <LibrarianAnalytics />;
        }
    };

    const tabs: { id: LibraryView, name: string, icon: 'pie-chart' | 'search' | 'briefcase' }[] = [
        { id: 'analytics', name: 'Analytics', icon: 'pie-chart' },
        { id: 'catalog', name: 'Book Catalog', icon: 'search' },
        { id: 'circulation', name: 'Circulation Desk', icon: 'briefcase' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Library Management</h1>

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

export default LibraryDashboard;
