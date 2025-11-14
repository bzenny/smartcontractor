
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-sm p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
};