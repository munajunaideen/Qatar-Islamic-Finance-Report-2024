
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface LineChartData {
  [key: string]: string | number;
}

interface CustomLineChartProps {
  data: LineChartData[];
  dataKeys: { key: string; color: string }[];
  xAxisKey: string;
}

export const CustomLineChart: React.FC<CustomLineChartProps> = ({ data, dataKeys, xAxisKey }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        {dataKeys.map(item => (
          <Line key={item.key} type="monotone" dataKey={item.key} stroke={item.color} strokeWidth={2} activeDot={{ r: 8 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
};
