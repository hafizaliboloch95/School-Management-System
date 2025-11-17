
import React, { useState, useEffect } from 'react';
import * as feeService from '../../services/feeService';
import { FeeAnalyticsData } from '../../types';
import Icon from '../common/Icon';

const FeeReports: React.FC = () => {
    const [analytics, setAnalytics] = useState<FeeAnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            setIsLoading(true);
            const data = await feeService.getFeeAnalytics();
            setAnalytics(data);
            setIsLoading(false);
        };
        fetchAnalytics();
    }, []);

    if (isLoading || !analytics) {
        return <div className="text-center p-10">Loading financial reports...</div>;
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Financial Overview</h2>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard title="Today's Collection" value={`₹${analytics.todayCollection.toLocaleString()}`} />
                <KpiCard title="Total Outstanding" value={`₹${analytics.totalOutstanding.toLocaleString()}`} />
                <KpiCard title="Collection Rate" value={`${analytics.collectionPercentage}%`} />
                <KpiCard title="Defaulters" value={analytics.defaultersCount.toString()} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <ChartPlaceholder title="Monthly Collection Trend" />
                 <ChartPlaceholder title="Payment Method Distribution" />
            </div>

            {/* Defaulters List */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2 text-white">Top Fee Defaulters</h3>
                <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-900/30">
                        <tr>
                            <th className="p-2">Student</th>
                            <th className="p-2">Class</th>
                            <th className="p-2 text-center">Days Overdue</th>
                            <th className="p-2 text-right">Amount Due</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-300">
                        {analytics.defaulterList.map(student => (
                             <tr key={student.studentId} className="border-t border-gray-600">
                                <td className="p-2 flex items-center space-x-2">
                                    <img src={student.photoUrl} alt={student.name} className="w-8 h-8 rounded-full" />
                                    <span>{student.name}</span>
                                </td>
                                <td className="p-2">{student.className}</td>
                                <td className="p-2 text-center text-yellow-400">{student.daysOverdue}</td>
                                <td className="p-2 text-right font-bold text-red-400">
                                    ₹{student.dueAmount.toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    );
};

interface KpiCardProps {
    title: string;
    value: string;
}
const KpiCard: React.FC<KpiCardProps> = ({ title, value }) => (
    <div className="bg-gray-700/50 p-4 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-white">{value}</p>
    </div>
);

const ChartPlaceholder: React.FC<{title: string}> = ({title}) => (
    <div className="bg-gray-700/50 p-4 rounded-lg">
        <h3 className="font-semibold text-white mb-2">{title}</h3>
        <div className="h-64 bg-gray-800 rounded-md flex items-center justify-center text-gray-500">
            <Icon name="trending-up" className="w-12 h-12" />
            <span className="ml-2">Chart data will be displayed here</span>
        </div>
    </div>
);

export default FeeReports;
