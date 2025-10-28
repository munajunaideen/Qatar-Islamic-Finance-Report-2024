import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

interface PieChartData {
  name: string;
  value: number;
  // FIX: Add index signature to satisfy recharts data prop type which expects an indexable type.
  [key:string]: string | number;
}

interface CustomPieChartProps {
  data: PieChartData[];
}

const BASE_COLORS = ['#c4a25d', '#6b7280', '#e6d5b8', '#d1d5db']; // Gold, Gray, Light Gold, Light Gray

const renderLegend = (props: any) => {
  const { payload } = props;
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-4">
      {
        payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center text-xs text-gray-600 dark:text-gray-300">
            <span className="w-3 h-3 rounded-sm mr-2" style={{ backgroundColor: entry.color }}></span>
            {entry.value}
          </li>
        ))
      }
    </ul>
  );
};


export const CustomPieChart: React.FC<CustomPieChartProps> = ({ data }) => {
  const { accentColor } = useTheme();
  const chartColors = [accentColor, ...BASE_COLORS];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          labelLine={false}
          outerRadius="85%"
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number, name: string) => [`${value.toFixed(1)}%`, name]} />
        <Legend content={renderLegend} wrapperStyle={{ bottom: 0 }}/>
      </PieChart>
    </ResponsiveContainer>
  );
};