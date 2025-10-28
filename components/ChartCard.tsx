
import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  heightClass?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, children, className, heightClass = '' }) => {
  return (
    <div className={`chart-card p-4 sm:p-6 rounded-2xl ${className}`}>
      <h3 className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">{title}</h3>
      <div className={heightClass}>
        {children}
      </div>
    </div>
  );
};