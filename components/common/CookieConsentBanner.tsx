import React, { useState, useEffect } from 'react';
import Button from './Button';

const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (consent !== 'given') {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'given');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4 z-50 transform transition-transform duration-300 animate-slide-up">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300">
          We use cookies to ensure you get the best experience on our website. By continuing to use this site, you agree to our use of cookies.
        </p>
        <div className="flex items-center space-x-4">
          <a href="#" className="text-sm text-purple-400 hover:underline">Privacy Policy</a>
          <Button onClick={handleAccept} size="sm" className="w-auto px-6">
            Accept
          </Button>
        </div>
      </div>
       <style>{`
        @keyframes slide-up {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
        }
        .animate-slide-up {
            animation: slide-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CookieConsentBanner;
