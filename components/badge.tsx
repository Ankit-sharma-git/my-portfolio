import React from 'react';

interface BadgeProps {
  text: string;
  variant?: 'default' | 'outline' | 'tech';
}

const Badge = ({ text, variant = 'default' }: BadgeProps) => {
  // Define styles based on the variant prop
  const baseStyles = "px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors";
  
  const variants = {
    default: "bg-gray-100 text-gray-800 hover:bg-gray-200",
    outline: "border border-gray-300 text-gray-600 hover:border-black hover:text-black",
    tech: "bg-blue-50 text-blue-600 border border-blue-100"
  };

  return (
    <span className={`${baseStyles} ${variants[variant]}`}>
      {text}
    </span>
  );
};

export default Badge;