
import React, { useState, useEffect } from 'react';
import Icon from '../common/Icon';
import VehicleManager from './VehicleManager';
import RoutePlanner from './RoutePlanner';
import DriverList from './DriverList';
import LiveTracking from './LiveTracking';
import * as transportService from '../../services/transportService';
import { TransportAnalyticsData } from '../../types';

type TransportView = 'dashboard' | 'vehicles' | 'routes' | 'drivers' | 'tracking';

const TransportDashboard: React.FC = () => {
    const [view, setView] = useState<TransportView>('dashboard');
    const [analytics, setAnalytics] = useState<TransportAnalyticsData | null>(null);

    useEffect(() => {
        const fetchAnalytics = async () => {
            const data = await transportService.getAnalytics();
            setAnalytics(data);
        };
        fetchAnalytics();
    }, []);

    const renderContent = () => {
        switch (view) {
            case 'vehicles':
                return <VehicleManager />;
            case 'routes':
                return <RoutePlanner />;
            case 'drivers':
                return <DriverList />;
            case 'tracking':
                return <LiveTracking />;
            case 'dashboard':
            default:
                return <DashboardOverview analytics={analytics} setView={setView} />;
        }
    };

    const tabs: { id: TransportView, name: string, icon: any }[] = [
        { id: 'dashboard', name: 'Overview', icon: 'pie-chart' },
        { id: 'tracking', name: 'Live Tracking', icon: 'map-pin' },
        { id: 'vehicles', name: 'Vehicles', icon: 'bus' },
        { id: 'routes', name: 'Routes', icon: 'navigation' },
        { id: 'drivers', name: 'Drivers', icon: 'user' },
    ];

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Transport Management</h1>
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

const DashboardOverview: React.FC<{ analytics: TransportAnalyticsData | null, setView: (view: TransportView) => void }> = ({ analytics, setView }) => {
    if (!analytics) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard 
                    title="Total Vehicles" 
                    value={analytics.totalVehicles.toString()} 
                    icon="bus" 
                    color="blue"
                    onClick={() => setView('vehicles')}
                />
                <KpiCard 
                    title="Active Routes" 
                    value={analytics.activeRoutes.toString()} 
                    icon="navigation" 
                    color="green"
                    onClick={() => setView('routes')}
                />
                <KpiCard 
                    title="Students Transported" 
                    value={analytics.studentsUsingTransport.toString()} 
                    icon="users" 
                    color="purple" 
                />
                <KpiCard 
                    title="Vehicles in Maintenance" 
                    value={analytics.vehiclesInMaintenance.toString()} 
                    icon="tool" 
                    color="red" 
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Operational Metrics */}
                <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Operational Metrics</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-400">On-Time Performance</span>
                            <span className="font-bold text-green-400">{analytics.onTimePerformance}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{width: `${analytics.onTimePerformance}%`}}></div>
                        </div>
                        
                        <div className="flex justify-between items-center pt-2">
                            <span className="text-gray-400">Monthly Fuel Cost</span>
                            <span className="font-bold">₹{analytics.monthlyFuelCost.toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-gray-400">Avg Maintenance Cost</span>
                            <span className="font-bold">₹{analytics.avgMaintenanceCost.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                         <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex flex-col items-center justify-center text-center transition">
                            <Icon name="fuel" className="w-6 h-6 text-yellow-500 mb-2"/>
                            <span className="text-sm">Log Fuel</span>
                        </button>
                        <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex flex-col items-center justify-center text-center transition">
                            <Icon name="tool" className="w-6 h-6 text-red-500 mb-2"/>
                            <span className="text-sm">Report Breakdown</span>
                        </button>
                         <button onClick={() => setView('tracking')} className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex flex-col items-center justify-center text-center transition">
                            <Icon name="map-pin" className="w-6 h-6 text-blue-500 mb-2"/>
                            <span className="text-sm">Track Live</span>
                        </button>
                         <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg flex flex-col items-center justify-center text-center transition">
                            <Icon name="file-text" className="w-6 h-6 text-purple-500 mb-2"/>
                            <span className="text-sm">Generate Report</span>
                        </button>
                    </div>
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

export default TransportDashboard;
