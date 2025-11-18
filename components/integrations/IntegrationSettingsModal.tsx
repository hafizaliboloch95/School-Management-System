import React, { useState, useEffect } from 'react';
import { Integration, IntegrationSetting } from '../../types';
import * as integrationsService from '../../services/integrationsService';
import Button from '../common/Button';
import Input from '../common/Input';
import Notification from '../common/Notification';

interface IntegrationSettingsModalProps {
  integration: Integration;
  onSave: (updatedIntegration: Integration) => void;
  onClose: () => void;
}

const IntegrationSettingsModal: React.FC<IntegrationSettingsModalProps> = ({ integration, onSave, onClose }) => {
    const [settings, setSettings] = useState<IntegrationSetting[]>([]);
    const [isEnabled, setIsEnabled] = useState(integration.isEnabled);
    const [isTesting, setIsTesting] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

    useEffect(() => {
        setSettings(JSON.parse(JSON.stringify(integration.settings)));
        setIsEnabled(integration.isEnabled);
        setTestResult(null);
    }, [integration]);

    const handleSettingChange = (key: string, value: string | boolean) => {
        setSettings(prev =>
            prev.map(s => (s.key === key ? { ...s, value } : s))
        );
    };

    const handleTestConnection = async () => {
        setIsTesting(true);
        setTestResult(null);
        const result = await integrationsService.testIntegration(integration.id, settings);
        setTestResult(result);
        setIsTesting(false);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const updatedIntegration = await integrationsService.updateIntegration(integration.id, isEnabled, settings);
            onSave(updatedIntegration);
        } catch (error) {
            console.error("Failed to save integration", error);
            // Show toast or error message
        } finally {
            setIsSaving(false);
        }
    };
    
    const renderField = (setting: IntegrationSetting) => {
        switch (setting.type) {
            case 'password':
            case 'text':
                return (
                    <Input
                        key={setting.key}
                        label={setting.label}
                        type={setting.type}
                        value={setting.value as string}
                        onChange={e => handleSettingChange(setting.key, e.target.value)}
                        required={setting.required}
                    />
                );
            default:
                return null;
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between bg-gray-700/50 p-3 rounded-lg">
                <span className="font-medium text-white">Enable {integration.name}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={isEnabled}
                        onChange={e => setIsEnabled(e.target.checked)}
                        className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-purple-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
            </div>
            
            <div className={`space-y-4 transition-opacity ${isEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                 {settings.map(renderField)}
            </div>

            {testResult && (
                <Notification
                    type={testResult.success ? 'success' : 'error'}
                    message={testResult.message}
                />
            )}

            <div className="flex flex-col sm:flex-row-reverse gap-3 mt-6">
                <Button onClick={handleSave} isLoading={isSaving} className="w-full sm:w-auto">
                    Save Configuration
                </Button>
                 <Button onClick={handleTestConnection} isLoading={isTesting} variant="secondary" className="w-full sm:w-auto">
                    Test Connection
                </Button>
                 <Button onClick={onClose} variant="secondary" className="w-full sm:w-auto sm:mr-auto !bg-transparent text-gray-400 hover:!bg-gray-700">
                    Cancel
                </Button>
            </div>
        </div>
    );
};

export default IntegrationSettingsModal;