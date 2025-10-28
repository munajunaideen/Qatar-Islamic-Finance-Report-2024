import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { CustomizedAxisTick } from './CustomizedAxisTick';

interface BarChartData {
  name: string;
  [key: string]: string | number;
}

interface CustomBarChartProps {
  data: BarChartData[];
  dataKeys: { key: string; color?: string }[];
  useLogo?: boolean;
  colorByValue?: { positive: string; negative: string };
}

export const CustomBarChart: React.FC<CustomBarChartProps> = ({ data, dataKeys, useLogo = false, colorByValue }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: useLogo ? 30 : 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis 
            dataKey="name" 
            tick={<CustomizedAxisTick useLogo={useLogo} />} 
            height={useLogo ? 60 : 50} 
            interval={0}
        />
        <YAxis />
        <Tooltip />
        <Legend />
        <ReferenceLine y={0} stroke="#666" />
        {dataKeys.map(item => (
          <Bar key={item.key} dataKey={item.key} fill={item.color}>
            {colorByValue && data.map((entry, index) => {
              const value = entry[item.key] as number;
              const color = value >= 0 ? colorByValue.positive : colorByValue.negative;
              return <Cell key={`cell-${index}`} fill={color} />;
            })}
          </Bar>
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};