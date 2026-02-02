import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  icon,
  ...props 
}) => {
  // Changed rounded-md to rounded-full for cuter look
  const baseStyles = "inline-flex items-center justify-center px-5 py-2.5 border text-sm font-bold rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 transform active:scale-95";
  
  const variants = {
    primary: "border-transparent text-white bg-rose-500 hover:bg-rose-600 focus:ring-rose-400 shadow-rose-200",
    secondary: "border-2 border-rose-200 text-rose-600 bg-white hover:bg-rose-50 focus:ring-rose-400",
    danger: "border-transparent text-white bg-red-500 hover:bg-red-600 focus:ring-red-400",
    ghost: "border-transparent text-gray-600 hover:bg-rose-100 hover:text-rose-600 focus:ring-gray-500"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon && <span className="mr-2 -ml-1 h-5 w-5">{icon}</span>}
      {children}
    </button>
  );
};