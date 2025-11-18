import React from 'react';
import { ChartData } from '../../../types';

interface ChartWidgetProps {
  title: string;
  data: ChartData;
}

const DonutChart: React.FC<{ data: ChartData }> = ({ data }) => {
    const dataset = data.datasets[0];
    if (!dataset || dataset.data.length === 0) {
        return <div className="text-gray-400">No data available</div>;
    }
    const total = dataset.data.reduce((sum, value) => sum + value, 0);

    if (total === 0) {
        return (
             <div className="flex items-center justify-center h-full text-gray-400">
                No data to display
            </div>
        );
    }

    const size = 150;
    const strokeWidth = 15;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    // Calculate cumulative percentages to determine the starting offset for each segment
    const cumulativePercentages = dataset.data.reduce((acc, value) => {
        const lastValue = acc.length > 0 ? acc[acc.length - 1] : 0;
        acc.push(lastValue + (value / total) * 100);
        return acc;
    }, [] as number[]);

    return (
        <div className="flex items-center justify-center space-x-8">
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
                    {dataset.data.map((value, index) => {
                        const percent = (value / total) * 100;
                        const segmentLength = circumference * (percent / 100);
                        const cumulativePercentBefore = index > 0 ? cumulativePercentages[index - 1] : 0;
                        const offset = circumference * (cumulativePercentBefore / 100);

                        return (
                             <circle
                                key={index}
                                r={radius} cx={size / 2} cy={size / 2}
                                fill="transparent"
                                stroke={dataset.colors[index]}
                                strokeWidth={strokeWidth}
                                strokeDasharray={`${segmentLength} ${circumference}`}
                                strokeDashoffset={-offset}
                            />
                        );
                    })}
                </svg>
                 <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">{total.toLocaleString()}</span>
            </div>
            <div className="text-sm space-y-2">
                {data.labels.map((label, index) => (
                    <div key={label} className="flex items-center">
                        <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: dataset.colors[index] }}></span>
                        <span className="text-gray-400">{label}:</span>
                        <span className="font-semibold text-white ml-1">{dataset.data[index].toLocaleString()}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const BarChart: React.FC<{ data: ChartData }> = ({ data }) => {
    const maxValue = Math.max(1, ...data.datasets.flatMap(d => d.data)); // Use 1 as minimum to avoid division by zero
    return (
        <div className="flex justify-around items-end h-full pt-4 w-full">
            {data.labels.map((label, index) => (
                <div key={label} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="flex items-end h-32 space-x-1">
                        {data.datasets.map(dataset => (
                             <div 
                                key={dataset.label} 
                                className="w-6 rounded-t-sm"
                                style={{ 
                                    height: `${(dataset.data[index] / maxValue) * 100}%`,
                                    backgroundColor: dataset.colors[0]
                                }}
                                title={`${dataset.label}: ${dataset.data[index]}`}
                             />
                        ))}
                    </div>
                    <span className="text-xs text-gray-400">{label}</span>
                </div>
            ))}
        </div>
    );
};


const ChartWidget: React.FC<ChartWidgetProps> = ({ title, data }) => {
    const renderChart = () => {
        switch (data.type) {
            case 'donut':
                return <DonutChart data={data} />;
            case 'bar':
                return <BarChart data={data} />;
            default:
                return <p>Unsupported chart type</p>;
        }
    }
    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
            <h3 className="font-semibold text-white mb-4">{title}</h3>
            <div className="flex-grow flex items-center justify-center">
                 {renderChart()}
            </div>
        </div>
    );
};

export default ChartWidget;