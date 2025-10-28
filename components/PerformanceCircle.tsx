
import React from 'react';

interface PerformanceCircleProps {
    name: string;
    value: string;
    icon: React.ReactNode;
    color: string;
}

export const PerformanceCircle: React.FC<PerformanceCircleProps> = ({ name, value, icon, color }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center p-2 m-2 sm:m-4 w-28">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${color} shadow-md mb-4`}>
                {icon}
            </div>
            <p className="font-bold text-lg sm:text-xl text-gray-800 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{name}</p>
        </div>
    );
};