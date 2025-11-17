
import React, { useEffect, useState } from 'react';
import Icon from './Icon';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const toastConfig = {
  success: {
    icon: <Icon name="check-circle" className="w-6 h-6 text-green-400" />,
    bg: 'bg-green-500/20',
    border: 'border-green-500',
    text: 'text-green-300',
  },
  error: {
    icon: <Icon name="alert-triangle" className="w-6 h-6 text-red-400" />,
    bg: 'bg-red-500/20',
    border: 'border-red-500',
    text: 'text-red-300',
  },
};

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // Wait for fade out transition
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const config = toastConfig[type];

  return (
    <div
      className={`fixed bottom-5 right-5 w-full max-w-sm p-4 rounded-lg shadow-lg border ${config.bg} ${config.border} flex items-center space-x-4 z-[100] transition-all duration-300 ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
    >
      <div>{config.icon}</div>
      <div className={`text-sm font-medium ${config.text}`}>{message}</div>
      <button onClick={onClose} className="ml-auto text-gray-400 hover:text-white">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

// Hook to manage toasts
export const useToast = () => {
  const [toast, setToast] = useState<{ id: number, message: string, type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ id: Date.now(), message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  const ToastComponent = () => (
    toast ? <Toast key={toast.id} message={toast.message} type={toast.type} onClose={closeToast} /> : null
  );

  return { showToast, ToastComponent };
};
