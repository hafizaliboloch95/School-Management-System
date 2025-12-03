
import React from 'react';
import { QuickActionData, MainView } from '../../../types';
import Icon from '../../common/Icon';

interface QuickActionsWidgetProps {
  title: string;
  actions: QuickActionData[];
  onNavigate?: (view: MainView) => void;
}

const QuickActionsWidget: React.FC<QuickActionsWidgetProps> = ({ title, actions, onNavigate }) => {
  
  const handleClick = (actionStr: string) => {
    if (actionStr.startsWith('navigate:') && onNavigate) {
        // Extract the view name (e.g., 'students' from 'navigate:students')
        // Ignores any sub-paths for now as main navigation only handles top-level views
        const view = actionStr.split(':')[1].split('/')[0]; 
        onNavigate(view as MainView);
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
      <h3 className="font-semibold text-white mb-4">{title}</h3>
      <div className="grid grid-cols-2 gap-4 flex-grow">
        {actions.map((action) => (
          <button
            key={action.action}
            onClick={() => handleClick(action.action)}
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
