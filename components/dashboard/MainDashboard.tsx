import React, { useState, useEffect } from 'react';
import { User, DashboardWidget as WidgetData } from '../../types';
import * as dashboardService from '../../services/dashboardService';
import DashboardWidget from './widgets/DashboardWidget';

interface MainDashboardProps {
  user: User;
}

const colSpanClasses: { [key: number]: string } = {
    3: 'md:col-span-3',
    4: 'md:col-span-4',
    6: 'md:col-span-6',
    8: 'md:col-span-8',
    12: 'md:col-span-12',
};


const MainDashboard: React.FC<MainDashboardProps> = ({ user }) => {
    const [widgets, setWidgets] = useState<WidgetData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            setIsLoading(true);
            try {
                const response = await dashboardService.getDashboardLayout(user.role);
                setWidgets(response.widgets);
            } catch (error) {
                console.error("Failed to load dashboard:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboardData();
    }, [user.role]);

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-pulse">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className={`rounded-lg bg-gray-800
                        ${i < 4 ? 'col-span-1 md:col-span-3 h-32' : ''}
                        ${i === 4 ? 'col-span-1 md:col-span-4 h-64' : ''}
                        ${i === 5 ? 'col-span-1 md:col-span-8 h-64' : ''}
                        ${i > 5 ? 'col-span-1 md:col-span-6 h-48' : ''}
                    `}></div>
                ))}
            </div>
        );
    }
    
    if (widgets.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full bg-gray-800 rounded-lg p-10">
                <h2 className="text-2xl font-bold">Welcome, {user.profile.fullName}!</h2>
                <p className="text-gray-400 mt-2">Your dashboard is being set up. Please check back later.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Welcome back, {user.profile.fullName.split(' ')[0]}!</h1>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {widgets.map(widget => (
                    <div 
                        key={widget.id} 
                        className={`col-span-1 ${colSpanClasses[widget.position.w] || 'md:col-span-12'}`}
                        style={{
                            gridRow: `span ${widget.position.h}`
                        }}
                    >
                        <DashboardWidget widget={widget} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MainDashboard;
