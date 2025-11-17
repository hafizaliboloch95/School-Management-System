
import React from 'react';
import Icon from './Icon';

interface NotificationProps {
  type: 'error' | 'success' | 'warning';
  message: string | React.ReactNode;
}

const notificationStyles = {
  error: {
    bg: 'bg-red-500/20',
    border: 'border-red-500',
    text: 'text-red-300',
    icon: <Icon name="alert-triangle" className="w-5 h-5 text-red-400" />,
  },
  success: {
    bg: 'bg-green-500/20',
    border: 'border-green-500',
    text: 'text-green-300',
    icon: <Icon name="check-circle" className="w-5 h-5 text-green-400" />,
  },
  warning: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500',
    text: 'text-yellow-300',
    icon: <Icon name="alert-triangle" className="w-5 h-5 text-yellow-400" />,
  },
};

const Notification: React.FC<NotificationProps> = ({ type, message }) => {
  const styles = notificationStyles[type];

  if (!message) return null;

  return (
    <div className={`p-4 rounded-md border ${styles.bg} ${styles.border} flex items-start space-x-3`}>
      <div className="flex-shrink-0">{styles.icon}</div>
      <div className={`text-sm ${styles.text}`}>
        {message}
      </div>
    </div>
  );
};

export default Notification;
