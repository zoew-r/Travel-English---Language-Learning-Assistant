import React from 'react';

interface NeuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
}

const NeuButton: React.FC<NeuButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseClasses = "px-6 py-3 rounded-xl font-semibold transition-all duration-200 outline-none flex items-center justify-center gap-2";
  
  // Neumorphic Styles
  // Default (State 1): Outer Shadow
  // Active (State 2): Inner Shadow (Inset)
  
  let colorClasses = "";
  
  if (variant === 'primary') {
    colorClasses = "text-blue-600 bg-[#e0e5ec] shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] hover:text-blue-700 active:shadow-[inset_4px_4px_8px_#b8b9be,inset_-4px_-4px_8px_#ffffff]";
  } else if (variant === 'secondary') {
    colorClasses = "text-gray-600 bg-[#e0e5ec] shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] hover:text-gray-800 active:shadow-[inset_4px_4px_8px_#b8b9be,inset_-4px_-4px_8px_#ffffff]";
  } else if (variant === 'danger') {
    colorClasses = "text-red-500 bg-[#e0e5ec] shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] hover:text-red-700 active:shadow-[inset_4px_4px_8px_#b8b9be,inset_-4px_-4px_8px_#ffffff]";
  }

  return (
    <button 
      className={`${baseClasses} ${colorClasses} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default NeuButton;
