import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  isPassword?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  isPassword = false, 
  className = '', 
  ...props 
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative">
        <input
          type={isPassword && !showPassword ? 'password' : 'text'}
          className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-10"
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          {isPassword ? (
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="focus:outline-none hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          ) : (
            icon
          )}
        </div>
      </div>
    </div>
  );
};