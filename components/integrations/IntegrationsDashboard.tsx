
import React, { useState, useEffect } from 'react';
import { Integration, IntegrationCategory } from '../../types';
import * as integrationsService from '../../services/integrationsService';
import Icon from '../common/Icon';
import Modal from '../common/Modal';
import IntegrationSettingsModal from './IntegrationSettingsModal';

const IntegrationsDashboard: React.FC = () => {
    const [integrations, setIntegrations] = useState<Integration[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);

    const fetchIntegrations = async () => {
        setIsLoading(true);
        const data = await integrationsService.getIntegrations();
        setIntegrations(data);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchIntegrations();
    }, []);

    const handleOpenSettings = (integration: Integration) => {
        setSelectedIntegration(integration);
    };

    const handleCloseSettings = () => {
        setSelectedIntegration(null);
    };
    
    const handleSave = async (updatedIntegration: Integration) => {
        // Update the state locally for immediate feedback
        setIntegrations(prev => prev.map(i => i.id === updatedIntegration.id ? updatedIntegration : i));
        handleCloseSettings();
    };

    const groupedIntegrations = integrations.reduce((acc, integration) => {
        (acc[integration.category] = acc[integration.category] || []).push(integration);
        return acc;
    }, {} as Record<IntegrationCategory, Integration[]>);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Third-Party Integrations</h1>

            {isLoading && <p>Loading integrations...</p>}

            {!isLoading && Object.entries(groupedIntegrations).map(([category, items]) => (
                <div key={category}>
                    <h2 className="text-xl font-semibold mb-4 text-purple-300">{category}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* FIX: Cast items to Integration[] as Object.entries infers it as unknown. */}
                        {(items as Integration[]).map(integration => (
                            <IntegrationCard
                                key={integration.id}
                                integration={integration}
                                onConfigure={() => handleOpenSettings(integration)}
                            />
                        ))}
                    </div>
                </div>
            ))}
            
            <Modal
                isOpen={!!selectedIntegration}
                onClose={handleCloseSettings}
                title={`Configure ${selectedIntegration?.name}`}
                size="lg"
            >
                {selectedIntegration && (
                    <IntegrationSettingsModal
                        integration={selectedIntegration}
                        onSave={handleSave}
                        onClose={handleCloseSettings}
                    />
                )}
            </Modal>
        </div>
    );
};


interface IntegrationCardProps {
    integration: Integration;
    onConfigure: () => void;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ integration, onConfigure }) => {
    const statusStyles = {
        connected: { text: 'text-green-300', bg: 'bg-green-500/10' },
        not_configured: { text: 'text-yellow-300', bg: 'bg-yellow-500/10' },
        error: { text: 'text-red-300', bg: 'bg-red-500/10' },
    };
    const statusStyle = statusStyles[integration.status];

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex flex-col">
            <div className="flex items-start justify-between">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-700 rounded-lg">
                    <Icon name={integration.logo} className="w-8 h-8" />
                </div>
                <div className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyle.bg} ${statusStyle.text} capitalize`}>
                    {integration.status.replace('_', ' ')}
                </div>
            </div>
            <div className="mt-4 flex-grow">
                <h3 className="text-lg font-bold text-white">{integration.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{integration.description}</p>
            </div>
            <div className="mt-6">
                <button
                    onClick={onConfigure}
                    className="w-full text-center px-4 py-2 border border-gray-600 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 transition-colors"
                >
                    Configure
                </button>
            </div>
        </div>
    );
};

export default IntegrationsDashboard;
