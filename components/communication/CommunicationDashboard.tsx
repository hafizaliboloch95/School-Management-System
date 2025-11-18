import React, { useState } from 'react';
import Icon from '../common/Icon';
import NoticeBoard from './NoticeBoard';
import MessagingClient from './MessagingClient';
import EventsCalendar from './EventsCalendar';

type CommunicationView = 'notices' | 'messaging' | 'events' | 'announcements';

const CommunicationDashboard: React.FC = () => {
    const [view, setView] = useState<CommunicationView>('messaging');

    const renderContent = () => {
        switch (view) {
            case 'messaging':
                return <MessagingClient />;
            case 'events':
                return <EventsCalendar />;
            case 'notices':
            default:
                return <NoticeBoard />;
        }
    };

    const tabs: { id: CommunicationView, name: string, icon: 'clipboard-list' | 'megaphone' | 'message-square' | 'calendar' }[] = [
        { id: 'notices', name: 'Notice Board', icon: 'clipboard-list' },
        { id: 'messaging', name: 'Internal Messaging', icon: 'message-square' },
        { id: 'events', name: 'Events Calendar', icon: 'calendar' },
        { id: 'announcements', name: 'Announcements', icon: 'megaphone' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Communication Hub</h1>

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
                {/* Remove padding on mobile for full-width components like chat */}
                <div className="p-0 sm:p-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default CommunicationDashboard;
