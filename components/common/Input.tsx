
import React, { useState } from 'react';
import Icon from './Icon';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: 'user' | 'lock' | 'mail';
}

const Input: React.FC<InputProps> = ({ label, type = 'text', icon, ...props }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = type === 'password';

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const currentType = isPasswordField ? (isPasswordVisible ? 'text' : 'password') : type;

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Icon name={icon} className="w-5 h-5" />
          </div>
        )}
        <input
          type={currentType}
          className={`w-full p-3 ${icon ? 'pl-10' : ''} bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200`}
          {...props}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
          >
            <Icon name={isPasswordVisible ? 'eye-off' : 'eye'} className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
