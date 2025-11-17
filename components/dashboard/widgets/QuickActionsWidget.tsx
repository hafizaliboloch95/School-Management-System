
import React from 'react';
import { QuickActionData } from '../../../types';
import Icon from '../../common/Icon';

interface QuickActionsWidgetProps {
  title: string;
  actions: QuickActionData[];
}

const QuickActionsWidget: React.FC<QuickActionsWidgetProps> = ({ title, actions }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
      <h3 className="font-semibold text-white mb-4">{title}</h3>
      <div className="grid grid-cols-2 gap-4 flex-grow">
        {actions.map((action) => (
          <button
            key={action.action}
            className="bg-gray-700/50 hover:bg-gray-700 text-gray-300 p-3 rounded-lg flex flex-col items-center justify-center text-center transition-colors"
          >
            <Icon name={action.icon} className="w-6 h-6 mb-2" />
            <span className="text-xs font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsWidget;
