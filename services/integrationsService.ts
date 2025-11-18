import {
    Integration,
    IntegrationCategory,
    IntegrationStatus,
    IntegrationSetting
} from '../types';
import { delay } from '../utils/delay';

let mockIntegrations: Integration[] = [
    {
        id: 'stripe',
        name: 'Stripe',
        description: 'Accept payments from customers worldwide.',
        logo: 'stripe',
        category: IntegrationCategory.PAYMENT,
        status: IntegrationStatus.NOT_CONFIGURED,
        isEnabled: false,
        settings: [
            { key: 'api_key', label: 'API Key', type: 'password', value: '', required: true },
            { key: 'secret_key', label: 'Secret Key', type: 'password', value: '', required: true },
        ]
    },
    {
        id: 'twilio',
        name: 'Twilio',
        description: 'Send SMS notifications and alerts to users.',
        logo: 'twilio',
        category: IntegrationCategory.COMMUNICATION,
        status: IntegrationStatus.CONNECTED,
        isEnabled: true,
        settings: [
            { key: 'account_sid', label: 'Account SID', type: 'text', value: 'ACxxxxxxxxxxxxxxxxxxxxxxxx', required: true },
            { key: 'auth_token', label: 'Auth Token', type: 'password', value: 'sk_xxxxxxxxxxxxxxxxxxxxxxxx', required: true },
            { key: 'phone_number', label: 'From Phone Number', type: 'text', value: '+15005550006', required: true },
        ]
    },
    {
        id: 'aws_s3',
        name: 'AWS S3',
        description: 'Store and serve files from Amazon S3.',
        logo: 'aws',
        category: IntegrationCategory.CLOUD_STORAGE,
        status: IntegrationStatus.NOT_CONFIGURED,
        isEnabled: false,
        settings: [
            { key: 'access_key_id', label: 'Access Key ID', type: 'text', value: '', required: true },
            { key: 'secret_access_key', label: 'Secret Access Key', type: 'password', value: '', required: true },
            { key: 'bucket_name', label: 'Bucket Name', type: 'text', value: '', required: true },
            { key: 'region', label: 'Region', type: 'text', value: 'us-east-1', required: true },
        ]
    },
    {
        id: 'google_classroom',
        name: 'Google Classroom',
        description: 'Sync classes, assignments, and grades.',
        logo: 'google-classroom',
        category: IntegrationCategory.LMS,
        status: IntegrationStatus.ERROR,
        isEnabled: true,
        settings: [
            { key: 'client_id', label: 'Client ID', type: 'text', value: 'xxxx.apps.googleusercontent.com', required: true },
            { key: 'client_secret', label: 'Client Secret', type: 'password', value: 'GOCSPX-xxxxxxxx', required: true },
        ]
    }
];

export const getIntegrations = async (): Promise<Integration[]> => {
    await delay(500);
    return JSON.parse(JSON.stringify(mockIntegrations));
};

export const updateIntegration = async (integrationId: string, isEnabled: boolean, settings: IntegrationSetting[]): Promise<Integration> => {
    await delay(800);
    const index = mockIntegrations.findIndex(i => i.id === integrationId);
    if (index === -1) {
        throw new Error('Integration not found');
    }
    
    const allSettingsFilled = settings.every(s => !s.required || (s.value && String(s.value).trim() !== ''));
    
    mockIntegrations[index] = {
        ...mockIntegrations[index],
        isEnabled,
        settings,
        status: isEnabled 
            ? (allSettingsFilled ? IntegrationStatus.CONNECTED : IntegrationStatus.NOT_CONFIGURED)
            : IntegrationStatus.NOT_CONFIGURED,
    };
    
    return JSON.parse(JSON.stringify(mockIntegrations[index]));
};

export const testIntegration = async (integrationId: string, settings: IntegrationSetting[]): Promise<{ success: boolean; message: string }> => {
    await delay(1200);
    const integration = mockIntegrations.find(i => i.id === integrationId);
    if (!integration) {
        return { success: false, message: 'Integration not found.' };
    }

    const allRequiredFilled = settings.every(s => !s.required || (s.value && String(s.value).trim() !== ''));
    if (!allRequiredFilled) {
        return { success: false, message: 'Please fill all required fields.' };
    }
    
    // Simulate a failure for specific cases
    if (integrationId === 'google_classroom') {
        return { success: false, message: 'Failed to connect. Invalid credentials or API not enabled.' };
    }

    return { success: true, message: 'Connection successful!' };
};