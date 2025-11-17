
import React, { useState, useEffect } from 'react';
import * as libraryService from '../../services/libraryService';
import { LibraryAnalyticsData, IssueStatus } from '../../types';
import Icon from '../common/Icon';

const LibrarianAnalytics: React.FC = () => {
    const [analytics, setAnalytics] = useState<LibraryAnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            setIsLoading(true);
            const data = await libraryService.getLibrarianAnalytics();
            setAnalytics(data);
            setIsLoading(false);
        };
        fetchAnalytics();
    }, []);

    if (isLoading || !analytics) {
        return <div className="text-center p-10">Loading library analytics...</div>;
    }

    const getStatusChip = (status: IssueStatus) => {
        switch (status) {
            case IssueStatus.ISSUED: return <span className="text-xs font-medium mr-2 px-2.5 py-0.5 rounded bg-blue-900 text-blue-300">Issued</span>;
            case IssueStatus.RETURNED: return <span className="text-xs font-medium mr-2 px-2.5 py-0.5 rounded bg-green-900 text-green-300">Returned</span>;
            case IssueStatus.OVERDUE: return <span className="text-xs font-medium mr-2 px-2.5 py-0.5 rounded bg-red-900 text-red-300">Overdue</span>;
            default: return null;
        }
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Librarian Dashboard</h2>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard title="Total Books" value={analytics.totalBooks.toLocaleString()} icon="book-open" color="purple" />
                <KpiCard title="Books on Loan" value={analytics.booksOnLoan.toLocaleString()} icon="arrow-up-right" color="blue" />
                <KpiCard title="Overdue Books" value={analytics.overdueBooks.toLocaleString()} icon="clock" color="red" />
                <KpiCard title="Active Members" value={analytics.totalMembers.toLocaleString()} icon="users" color="green" />
            </div>

            {/* Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Popular Books */}
                <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2 text-white">Most Popular Books</h3>
                    <ul className="space-y-3">
                        {analytics.popularBooks.map(({ book, issueCount }) => (
                            <li key={book.id} className="flex items-center space-x-3 text-sm">
                                <img src={book.coverImageUrl} alt={book.title} className="w-10 h-14 object-cover rounded" />
                                <div className="flex-1">
                                    <p className="font-semibold text-white">{book.title}</p>
                                    <p className="text-gray-400">{book.authors[0]}</p>
                                </div>
                                <p className="font-bold text-lg text-purple-400">{issueCount}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Recent Activity */}
                 <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2 text-white">Recent Activity</h3>
                     <ul className="space-y-3">
                        {analytics.recentActivity.map(activity => (
                             <li key={activity.id} className="text-sm border-b border-gray-600 pb-2">
                                 <div className="flex justify-between items-center">
                                     <p className="font-semibold text-white">{activity.bookTitle}</p>
                                     {getStatusChip(activity.status)}
                                 </div>
                                 <p className="text-gray-400">by {activity.memberName} on {activity.issueDate}</p>
                             </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

interface KpiCardProps {
    title: string;
    value: string;
    icon: 'book-open' | 'arrow-up-right' | 'clock' | 'users';
    color: 'purple' | 'blue' | 'red' | 'green';
}
const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon, color }) => {
    const colors = {
        purple: 'bg-purple-500/20 text-purple-300',
        blue: 'bg-blue-500/20 text-blue-300',
        red: 'bg-red-500/20 text-red-300',
        green: 'bg-green-500/20 text-green-300',
    }
    return (
        <div className="bg-gray-700/50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
                <p className="text-sm text-gray-400">{title}</p>
                 <div className={`p-2 rounded-full ${colors[color]}`}>
                    <Icon name={icon} className="w-5 h-5" />
                </div>
            </div>
            <p className="text-3xl font-bold text-white mt-2">{value}</p>
        </div>
    );
}

export default LibrarianAnalytics;
