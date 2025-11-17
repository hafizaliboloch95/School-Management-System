
import React from 'react';
import { KpiData } from '../../../types';
import Icon from '../../common/Icon';

interface KpiCardWidgetProps {
  title: string;
  data: KpiData;
}

const KpiCardWidget: React.FC<KpiCardWidgetProps> = ({ title, data }) => {
    const trendIcon = data.trend === 'up' ? '▲' : data.trend === 'down' ? '▼' : '–';
    const trendColor = data.trend === 'up' ? 'text-green-400' : data.trend === 'down' ? 'text-red-400' : 'text-gray-400';

    const colorClasses = {
        blue: 'bg-blue-500/10 text-blue-400',
        green: 'bg-green-500/10 text-green-400',
        red: 'bg-red-500/10 text-red-400',
        purple: 'bg-purple-500/10 text-purple-400',
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-gray-400">{title}</span>
                <div className={`p-2 rounded-full ${colorClasses[data.color]}`}>
                    <Icon name={data.icon} className="w-5 h-5" />
                </div>
            </div>
            <div>
                <p className="text-3xl font-bold text-white mt-2">{data.value}</p>
                {data.change && (
                     <p className={`text-xs mt-1 flex items-center ${trendColor}`}>
                        <span>{trendIcon}</span>
                        <span className="ml-1">{data.change}</span>
                    </p>
                )}
            </div>
        </div>
    );
};

export default KpiCardWidget;
