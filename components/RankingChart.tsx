import React from 'react';

interface DataPoint {
  name: string;
  value: number;
  logo: string;
}

interface RankingChartProps {
  data: DataPoint[];
}

export const RankingChart: React.FC<RankingChartProps> = ({ data }) => {
  const sortedData = [...data].sort((a, b) => b.value - a.value);
  const maxValue = sortedData.length > 0 ? sortedData[0].value : 0;

  return (
    <div className="space-y-2">
      {sortedData.map((item, index) => (
        <div
          key={item.name}
          className="flex items-center h-12 space-x-2 sm:space-x-4"
        >
          <img src={item.logo} alt={item.name} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-contain bg-gray-100" />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{item.name}</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 relative">
              <div 
                className="absolute top-0 left-0 h-full bg-brand-accent rounded-full flex items-center justify-end px-2"
                style={{ 
                  width: `${(item.value / maxValue) * 100}%`,
                }}
              >
                 <span className="text-white font-semibold text-xs">{item.value.toFixed(1)}B</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};