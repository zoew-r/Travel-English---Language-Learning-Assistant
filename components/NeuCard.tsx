import React from 'react';

interface NeuCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

const NeuCard: React.FC<NeuCardProps> = ({ children, className = '', onClick, hoverEffect = true }) => {
  const baseClasses = "bg-[#e0e5ec] rounded-2xl shadow-[8px_8px_16px_#b8b9be,-8px_-8px_16px_#ffffff] p-6 transition-all duration-300 ease-in-out border border-[#ffffff]/20";
  const hoverClasses = hoverEffect && onClick ? "hover:shadow-[4px_4px_8px_#b8b9be,-4px_-4px_8px_#ffffff] hover:scale-[0.99] active:shadow-[inset_6px_6px_12px_#b8b9be,inset_-6px_-6px_12px_#ffffff] cursor-pointer" : "";

  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default NeuCard;
