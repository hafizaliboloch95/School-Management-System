

import React, { useState } from 'react';
import FeeCollection from './FeeCollection';
import FeeReports from './FeeReports';
import FeeStructureSetup from './FeeStructureSetup';
import DiscountManager from './DiscountManager';
import Icon from '../common/Icon';

type FeeView = 'collection' | 'setup' | 'reports' | 'discounts';

const FeeDashboard: React.FC = () => {
    const [view, setView] = useState<FeeView>('collection');

    const renderContent = () => {
        switch (view) {
            case 'reports':
                return <FeeReports />;
            case 'setup':
                return <FeeStructureSetup />;
            case 'discounts':
                return <DiscountManager />;
            case 'collection':
            default:
                return <FeeCollection />;
        }
    };

    const tabs: { id: FeeView, name: string, icon: 'dollar-sign' | 'clipboard-list' | 'trending-up' | 'tag' }[] = [
        { id: 'collection', name: 'Fee Collection', icon: 'dollar-sign' },
        { id: 'reports', name: 'Reports & Analytics', icon: 'trending-up' },
        { id: 'setup', name: 'Fee Setup', icon: 'clipboard-list' },
        { id: 'discounts', name: 'Discounts', icon: 'tag' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Finance Management</h1>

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

export default FeeDashboard;
