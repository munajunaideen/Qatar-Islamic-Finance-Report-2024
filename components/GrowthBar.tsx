import React from 'react';

interface GrowthBarProps {
  name:string;
  value: number;
  icon?: string;
}

export const GrowthBar: React.FC<GrowthBarProps> = ({ name, value, icon }) => {
  const isPositive = value >= 0;
  // Define a max value for scaling, can be adjusted based on the largest expected value range
  const maxValue = 20; 
  const widthPercentage = Math.min(100, (Math.abs(value) / maxValue) * 100);

  return (
    <div className="flex items-center w-full my-2 space-x-2 sm:space-x-3">
      {icon && <img src={icon} alt={name} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-contain flex-shrink-0" />}
      <span className={`flex-shrink-0 w-20 sm:w-24 text-sm font-medium text-gray-700 dark:text-gray-300 truncate ${!icon && 'pl-9 sm:pl-11'}`}>{name}</span>
      <div className="flex-grow bg-gray-200 dark:bg-gray-700 rounded-md h-8 relative">
        <div
          style={{ width: `${widthPercentage}%` }}
          className={`h-full rounded-md flex items-center px-2 ${isPositive ? 'bg-brand-accent' : 'bg-brand-gray'}`}
        >
          <span className="font-bold text-sm text-white">
            {value.toFixed(1)}{name.includes('Growth') ? '%' : ''}
          </span>
        </div>
      </div>
    </div>
  );
};