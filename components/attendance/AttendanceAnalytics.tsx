
import React, { useState, useEffect } from 'react';
import * as attendanceService from '../../services/attendanceService';
import { AttendanceAnalyticsData } from '../../types';
import CircularProgress from '../common/CircularProgress';
import Icon from '../common/Icon';

const AttendanceAnalytics: React.FC = () => {
    const [analytics, setAnalytics] = useState<AttendanceAnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            setIsLoading(true);
            const data = await attendanceService.getAttendanceAnalytics();
            setAnalytics(data);
            setIsLoading(false);
        };
        fetchAnalytics();
    }, []);

    if (isLoading || !analytics) {
        return <div>Loading analytics...</div>;
    }

    const getPercentageColor = (p: number) => {
        if (p > 90) return 'green';
        if (p > 75) return 'yellow';
        return 'red';
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Attendance Overview</h2>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard 
                    title="Today's Attendance" 
                    value={`${analytics.todayPercentage}%`}
                    progress={analytics.todayPercentage}
                    color={getPercentageColor(analytics.todayPercentage)}
                />
                <KpiCard 
                    title="Monthly Average" 
                    value={`${analytics.monthlyAverage}%`}
                    progress={analytics.monthlyAverage}
                     color={getPercentageColor(analytics.monthlyAverage)}
                />
                <KpiCard title="Defaulters (<75%)" value={analytics.defaultersCount.toString()} color="red"/>
                <KpiCard title="Pending Leaves" value={analytics.pendingLeaves.toString()} color="yellow"/>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <ChartPlaceholder title="Daily Attendance Trend (Last 30 Days)" />
                 <ChartPlaceholder title="Class-wise Attendance Comparison" />
            </div>

            {/* Defaulters List */}
            <div className="bg-gray-700/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2 text-white">Attendance Defaulters</h3>
                <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase">
                        <tr>
                            <th className="p-2">Student</th>
                            <th className="p-2">Class</th>
                            <th className="p-2 text-center">Absent Days</th>
                            <th className="p-2 text-right">Percentage</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-300">
                        {analytics.defaulterList.map(student => (
                             <tr key={student.studentId} className="border-t border-gray-600">
                                <td className="p-2 flex items-center space-x-2">
                                    <img src={student.photoUrl} className="w-8 h-8 rounded-full" />
                                    <span>{student.name}</span>
                                </td>
                                <td className="p-2">{student.className}</td>
                                <td className="p-2 text-center">{student.absentDays}</td>
                                <td className={`p-2 text-right font-bold ${student.percentage < 75 ? 'text-red-400' : 'text-yellow-400'}`}>
                                    {student.percentage}%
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
    progress?: number;
    color: 'purple' | 'green' | 'yellow' | 'red';
}
const KpiCard: React.FC<KpiCardProps> = ({ title, value, progress, color }) => (
    <div className="bg-gray-700/50 p-4 rounded-lg flex items-center justify-between">
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        {progress !== undefined && <CircularProgress percentage={progress} size={60} strokeWidth={6} color={color}/>}
    </div>
);


const ChartPlaceholder: React.FC<{title: string}> = ({title}) => (
    <div className="bg-gray-700/50 p-4 rounded-lg">
        <h3 className="font-semibold text-white mb-2">{title}</h3>
        <div className="h-64 bg-gray-800 rounded-md flex items-center justify-center text-gray-500">
            <Icon name="pie-chart" className="w-12 h-12" />
            <span className="ml-2">Chart data would be displayed here</span>
        </div>
    </div>
);


export default AttendanceAnalytics;
