
import React from 'react';
import { DashboardWidget as WidgetData, KpiData, ChartData, TableData, QuickActionData, AlertData, MainView } from '../../../types';
import KpiCardWidget from './KpiCardWidget';
import ChartWidget from './ChartWidget';
import TableWidget from './TableWidget';
import QuickActionsWidget from './QuickActionsWidget';
import AlertsWidget from './AlertsWidget';

interface DashboardWidgetProps {
  widget: WidgetData;
  onNavigate?: (view: MainView) => void;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ widget, onNavigate }) => {
    const renderWidget = () => {
        switch (widget.type) {
            case 'kpi_card':
                return <KpiCardWidget title={widget.name} data={widget.data as KpiData} />;
            case 'chart':
                 return <ChartWidget title={widget.name} data={widget.data as ChartData} />;
            case 'table':
                return <TableWidget title={widget.name} data={widget.data as TableData} />;
            case 'quick_action':
                return <QuickActionsWidget title={widget.name} actions={widget.data as QuickActionData[]} onNavigate={onNavigate} />;
            case 'alert':
                return <AlertsWidget title={widget.name} alerts={widget.data as AlertData[]} />;
            default:
                return (
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 h-full">
                        <h3 className="font-semibold text-white">{widget.name}</h3>
                        <p className="text-gray-400">Unsupported widget type: {widget.type}</p>
                    </div>
                );
        }
    };

    return <div className="h-full">{renderWidget()}</div>;
};

export default DashboardWidget;
