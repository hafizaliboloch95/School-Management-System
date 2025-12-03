
import React, { useState, useEffect } from 'react';
import Icon from '../common/Icon';
import * as hostelService from '../../services/hostelService';
import { HostelAnalyticsData } from '../../types';
import RoomManager from './RoomManager';
import MessManager from './MessManager';
import VisitorManager from './VisitorManager';
import MaintenanceManager from './MaintenanceManager';

type HostelView = 'dashboard' | 'rooms' | 'mess' | 'visitors' | 'maintenance';

const HostelDashboard: React.FC = () => {
    const [view, setView] = useState<HostelView>('dashboard');
    const [analytics, setAnalytics] = useState<HostelAnalyticsData | null>(null);

    useEffect(() => {
        const fetchAnalytics = async () => {
            const data = await hostelService.getHostelAnalytics();
            setAnalytics(data);
        };
        fetchAnalytics();
    }, []);

    const renderContent = () => {
        switch (view) {
            case 'rooms':
                return <RoomManager />;
            case 'mess':
                return <MessManager />;
            case 'visitors':
                return <VisitorManager />;
            case 'maintenance':
                return <MaintenanceManager />;
            case 'dashboard':
            default:
                return <DashboardOverview analytics={analytics} setView={setView} />;
        }
    };

    const tabs: { id: HostelView, name: string, icon: any }[] = [
        { id: 'dashboard', name: 'Overview', icon: 'pie-chart' },
        { id: 'rooms', name: 'Rooms & Beds', icon: 'bed' },
        { id: 'mess', name: 'Mess Menu', icon: 'utensils' },
        { id: 'visitors', name: 'Visitors', icon: 'users' },
        { id: 'maintenance', name: 'Maintenance', icon: 'tool' },
    ];

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Hostel Management</h1>
            </div>

            <div className="bg-gray-800 rounded-lg flex-1 flex flex-col">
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
                <div className="p-6 flex-1 overflow-auto">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

const DashboardOverview: React.FC<{ analytics: HostelAnalyticsData | null, setView: (view: HostelView) => void }> = ({ analytics, setView }) => {
    if (!analytics) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard 
                    title="Occupancy Rate" 
                    value={`${analytics.occupancyRate}%`} 
                    icon="bed" 
                    color="blue"
                    onClick={() => setView('rooms')}
                />
                <KpiCard 
                    title="Present Today" 
                    value={analytics.studentsPresentToday.toString()} 
                    icon="check-circle" 
                    color="green"
                />
                <KpiCard 
                    title="Pending Maintenance" 
                    value={analytics.pendingMaintenance.toString()} 
                    icon="tool" 
                    color={analytics.pendingMaintenance > 0 ? 'red' : 'green'}
                    onClick={() => setView('maintenance')}
                />
                <KpiCard 
                    title="Active Visitors" 
                    value={analytics.activeVisitors.toString()} 
                    icon="users" 
                    color="purple"
                    onClick={() => setView('visitors')}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-gray-700/50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Capacity Overview</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-gray-300">Occupied</span>
                                <span className="text-white font-bold">{analytics.currentOccupancy}</span>
                            </div>
                            <div className="w-full bg-gray-600 rounded-full h-2.5">
                                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${(analytics.currentOccupancy / analytics.totalCapacity) * 100}%` }}></div>
                            </div>
                        </div>
                         <div className="flex justify-between text-sm text-gray-400 mt-2">
                             <span>Total Capacity: {analytics.totalCapacity}</span>
                             <span>Available: {analytics.totalCapacity - analytics.currentOccupancy}</span>
                         </div>
                    </div>
                </div>
                
                <div className="bg-gray-700/50 p-6 rounded-lg flex flex-col justify-center items-center text-center">
                     <h3 className="text-xl font-semibold mb-2">Today's Special</h3>
                     <div className="p-4 bg-purple-900/30 rounded-full mb-2">
                         <Icon name="utensils" className="w-8 h-8 text-purple-300" />
                     </div>
                     <p className="text-lg text-white">Paneer Butter Masala</p>
                     <p className="text-sm text-gray-400">Dinner Menu</p>
                     <button onClick={() => setView('mess')} className="mt-4 text-purple-400 hover:text-purple-300 text-sm font-medium">View Full Menu</button>
                </div>
            </div>
        </div>
    );
};

const KpiCard: React.FC<{title: string, value: string, icon: any, color: string, onClick?: () => void}> = ({ title, value, icon, color, onClick }) => {
    const colors: any = {
        blue: 'bg-blue-500/20 text-blue-300',
        green: 'bg-green-500/20 text-green-300',
        red: 'bg-red-500/20 text-red-300',
        purple: 'bg-purple-500/20 text-purple-300',
    };

    return (
        <div 
            onClick={onClick}
            className={`bg-gray-700/50 p-4 rounded-lg border border-gray-600 ${onClick ? 'cursor-pointer hover:bg-gray-700 transition' : ''}`}
        >
            <div className="flex justify-between items-start">
                <div className={`p-2 rounded-lg ${colors[color]}`}>
                    <Icon name={icon} className="w-6 h-6" />
                </div>
            </div>
            <div className="mt-4">
                <p className="text-sm text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    );
};

export default HostelDashboard;
