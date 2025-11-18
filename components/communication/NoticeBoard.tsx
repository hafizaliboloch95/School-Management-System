import React, { useState, useEffect } from 'react';
import { Notice } from '../../types';
import * as communicationService from '../../services/communicationService';
import Icon from '../common/Icon';
import PollNoticeCard from './PollNoticeCard';

const NoticeBoard: React.FC = () => {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [filteredNotices, setFilteredNotices] = useState<Notice[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('all');

    useEffect(() => {
        const fetchNotices = async () => {
            setIsLoading(true);
            const data = await communicationService.getNotices();
            setNotices(data);
            setFilteredNotices(data);
            setIsLoading(false);
        };
        fetchNotices();
    }, []);

    useEffect(() => {
        if (activeFilter === 'all') {
            setFilteredNotices(notices);
        } else {
            setFilteredNotices(notices.filter(n => n.category === activeFilter));
        }
    }, [activeFilter, notices]);

    const categories = ['all', 'academic', 'administrative', 'events', 'general'];

    const priorityStyles = {
        urgent: {
            bg: 'bg-red-500/10',
            border: 'border-red-500',
            text: 'text-red-400',
            label: 'Urgent'
        },
        high: {
            bg: 'bg-yellow-500/10',
            border: 'border-yellow-500',
            text: 'text-yellow-400',
            label: 'High Priority'
        },
        normal: {
            bg: 'bg-blue-500/10',
            border: 'border-blue-500',
            text: 'text-blue-400',
            label: 'Normal'
        },
    };
    
    const StandardNoticeCard: React.FC<{notice: Notice}> = ({ notice }) => {
        const styles = priorityStyles[notice.priority];
        return (
            <div className={`p-4 rounded-lg border-l-4 ${styles.border} ${styles.bg}`}>
                <div className="flex justify-between items-start">
                    <div>
                        <span className={`text-xs font-bold uppercase ${styles.text}`}>
                            {styles.label}
                        </span>
                        <h4 className="font-bold text-lg text-white mt-1">{notice.title}</h4>
                    </div>
                    <span className="text-xs text-gray-400 capitalize bg-gray-700 px-2 py-1 rounded-full">{notice.category}</span>
                </div>
                <p className="text-sm text-gray-300 mt-2">
                    {notice.content.substring(0, 150)}...
                </p>
                <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                    <span>Posted by {notice.postedBy} on {new Date(notice.postedAt).toLocaleDateString()}</span>
                    {notice.attachments.length > 0 && (
                        <a href="#" className="flex items-center space-x-1 text-purple-400 hover:underline">
                            <Icon name="file-text" className="w-4 h-4" />
                            <span>{notice.attachments.length} Attachment(s)</span>
                        </a>
                    )}
                </div>
            </div>
        );
    }


    return (
        <div className="flex flex-col md:flex-row gap-6">
            <aside className="md:w-1/4">
                <h3 className="font-semibold text-white mb-4">Categories</h3>
                <div className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto pb-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors whitespace-nowrap ${
                                activeFilter === cat ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                            }`}
                        >
                            <span className="capitalize">{cat}</span>
                        </button>
                    ))}
                </div>
            </aside>
            <main className="md:w-3/4">
                {isLoading && <p>Loading notices...</p>}
                {!isLoading && (
                    <div className="space-y-4">
                        {filteredNotices.map(notice => 
                            notice.poll 
                            ? <PollNoticeCard key={notice.id} notice={notice} priorityStyles={priorityStyles} /> 
                            : <StandardNoticeCard key={notice.id} notice={notice} />
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default NoticeBoard;
