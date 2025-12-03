
import React, { useState, useEffect } from 'react';
import { User, DashboardWidget as WidgetData, ProactiveSuggestion, MainView } from '../../types';
import * as dashboardService from '../../services/dashboardService';
import * as aiService from '../../services/aiService';
import DashboardWidget from './widgets/DashboardWidget';
import Icon from '../common/Icon';
import Button from '../common/Button';

interface MainDashboardProps {
  user: User;
  userContext?: string;
  onNavigate?: (view: MainView) => void;
}

const colSpanClasses: { [key: number]: string } = {
    3: 'md:col-span-3',
    4: 'md:col-span-4',
    6: 'md:col-span-6',
    8: 'md:col-span-8',
    12: 'md:col-span-12',
};


const MainDashboard: React.FC<MainDashboardProps> = ({ user, userContext = '', onNavigate }) => {
    const [widgets, setWidgets] = useState<WidgetData[]>([]);
    const [suggestions, setSuggestions] = useState<ProactiveSuggestion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSuggestionsLoading, setIsSuggestionsLoading] = useState(true);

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

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (userContext) {
                setIsSuggestionsLoading(true);
                try {
                    const data = await aiService.getProactiveSuggestions(userContext);
                    setSuggestions(data);
                } catch (err) {
                    console.error(err);
                } finally {
                    setIsSuggestionsLoading(false);
                }
            }
        };
        fetchSuggestions();
    }, [userContext]);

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
    
    if (widgets.length === 0 && suggestions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full bg-gray-800 rounded-lg p-10">
                <h2 className="text-2xl font-bold">Welcome, {user.profile.fullName}!</h2>
                <p className="text-gray-400 mt-2">Your dashboard is being set up. Please check back later.</p>
            </div>
        );
    }

    const suggestionStyles = {
        high: 'bg-red-500/10 border-red-500 text-red-200',
        medium: 'bg-yellow-500/10 border-yellow-500 text-yellow-200',
        low: 'bg-blue-500/10 border-blue-500 text-blue-200',
    };

    const suggestionIcons = {
        warning: 'alert-triangle',
        reminder: 'clock',
        tip: 'star',
        insight: 'trending-up'
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Welcome back, {user.profile.fullName.split(' ')[0]}!</h1>
            
            {/* AI Insights Section */}
            {suggestions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {suggestions.map(suggestion => (
                        <div key={suggestion.id} className={`p-4 rounded-lg border-l-4 flex flex-col justify-between ${suggestionStyles[suggestion.priority] || suggestionStyles.low}`}>
                            <div>
                                <div className="flex items-center mb-2">
                                    <Icon name={suggestionIcons[suggestion.type] as any} className="w-5 h-5 mr-2" />
                                    <h3 className="font-bold text-sm uppercase">{suggestion.title}</h3>
                                </div>
                                <p className="text-sm opacity-90 mb-3">{suggestion.message}</p>
                            </div>
                            {suggestion.action && suggestion.action.type === 'navigate' && onNavigate && (
                                <Button 
                                    size="sm" 
                                    variant="secondary" 
                                    className="self-start w-auto text-xs"
                                    onClick={() => onNavigate(suggestion.action!.value as MainView)}
                                >
                                    {suggestion.action.label} <Icon name="arrow-right" className="w-3 h-3 ml-1"/>
                                </Button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {widgets.map(widget => (
                    <div 
                        key={widget.id} 
                        className={`col-span-1 ${colSpanClasses[widget.position.w] || 'md:col-span-12'}`}
                        style={{
                            gridRow: `span ${widget.position.h}`
                        }}
                    >
                        <DashboardWidget widget={widget} onNavigate={onNavigate} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MainDashboard;
