
import React, { useEffect, useState } from 'react';
import Button from '../common/Button';

interface SessionTimeoutModalProps {
  isOpen: boolean;
  onStay: () => void;
  onLogout: () => void;
  countdown: number;
}

const SessionTimeoutModal: React.FC<SessionTimeoutModalProps> = ({ isOpen, onStay, onLogout, countdown }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 m-4 max-w-sm w-full shadow-2xl text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Session Expiring</h2>
        <p className="text-gray-300 mb-6">
          You will be logged out automatically in{' '}
          <span className="font-bold text-purple-400 text-lg">{countdown}</span> seconds.
        </p>
        <div className="space-y-4">
          <Button onClick={onStay} variant="primary">
            Stay Logged In
          </Button>
          <Button onClick={onLogout} variant="secondary">
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SessionTimeoutModal;
