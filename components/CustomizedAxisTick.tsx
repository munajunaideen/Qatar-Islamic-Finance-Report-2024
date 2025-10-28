import React from 'react';

export const CustomizedAxisTick: React.FC<any> = (props) => {
  const { x, y, payload, useLogo } = props;

  // Recharts nests the original data object in payload.payload
  const logoUrl = payload?.payload?.logo;

  if (useLogo && logoUrl) {
    return (
      <g transform={`translate(${x},${y})`}>
        <image 
          href={logoUrl} 
          x={-18} // Center the image
          y={10} // Position below the axis line
          height="36" 
          width="36"
        />
      </g>
    );
  }

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={16}
        textAnchor="end"
        fill="var(--text-color)"
        transform="rotate(-40)"
        fontSize={12}
        opacity={0.8}
      >
        {payload.value}
      </text>
    </g>
  );
};