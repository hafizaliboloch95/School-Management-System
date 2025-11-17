
import React from 'react';

interface AuthCardProps {
  title: string;
  children: React.ReactNode;
}

const AuthCard: React.FC<AuthCardProps> = ({ title, children }) => {
  return (
    <div className="w-full max-w-md bg-gray-800/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl shadow-2xl p-8 transform transition-all duration-500 hover:scale-[1.01]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white">School Management</h1>
        <p className="text-gray-400 mt-2">{title}</p>
      </div>
      {children}
    </div>
  );
};

export default AuthCard;
