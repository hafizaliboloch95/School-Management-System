
import React from 'react';
import { AlertData } from '../../../types';
import Icon from '../../common/Icon';

interface AlertsWidgetProps {
  title: string;
  alerts: AlertData[];
}

const AlertsWidget: React.FC<AlertsWidgetProps> = ({ title, alerts }) => {
    const severityStyles = {
        critical: 'bg-red-500/20 border-l-4 border-red-500',
        warning: 'bg-yellow-500/20 border-l-4 border-yellow-500',
        info: 'bg-blue-500/20 border-l-4 border-blue-500',
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
            <h3 className="font-semibold text-white mb-2">{title}</h3>
            <div className="space-y-3 overflow-y-auto flex-grow">
                {alerts.map(alert => (
                    <div key={alert.id} className={`p-3 rounded-r-lg ${severityStyles[alert.severity]}`}>
                        <div className="flex items-start space-x-2">
                            <Icon name="alert-triangle" className="w-5 h-5 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-white">{alert.title}</p>
                                <p className="text-xs text-gray-400">{alert.message}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AlertsWidget;
