
import React from 'react';
import type { LabResult } from '../types';

interface VitalsLabChartProps {
  labResult: LabResult;
}

const VitalsLabChart: React.FC<VitalsLabChartProps> = ({ labResult }) => {
  const Recharts = (window as any).Recharts;
  if (!Recharts) return null;

  const { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceArea } = Recharts;

  const data = labResult.history.map(item => ({
      ...item,
      // Format date for better readability on the chart axis
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' })
  }));

  const isAbnormal = (value: number) => value < labResult.normalRange.min || value > labResult.normalRange.max;

  // Find min and max values in history to set chart domain dynamically
  const values = labResult.history.map(h => h.value);
  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  const yAxisMin = Math.min(dataMin, labResult.normalRange.min) - 10;
  const yAxisMax = Math.max(dataMax, labResult.normalRange.max) + 10;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      return (
        <div className="bg-white/80 backdrop-blur-sm text-text-primary p-2 px-3 rounded-lg shadow-lg text-xs border border-white/20">
          <p className="font-bold">{`${label}`}</p>
          <p className={`${isAbnormal(value) ? 'text-red-500 font-semibold' : ''}`}>
            {`${payload[0].name}: ${value} ${labResult.unit}`}
            </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: -5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
        <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} dy={5} />
        <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[yAxisMin, yAxisMax]} dx={-5} />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#a5b4fc', strokeWidth: 1, strokeDasharray: '3 3' }} />
        <ReferenceArea y1={labResult.normalRange.min} y2={labResult.normalRange.max} strokeOpacity={0.3} fill="#10B981" fillOpacity={0.1} />
        <Line type="monotone" dataKey="value" name={labResult.name} stroke="#5856D6" strokeWidth={2.5} dot={{ r: 4, fill: '#5856D6', stroke: 'white', strokeWidth: 2 }} activeDot={{ r: 6, stroke: '#C7D2FE', strokeWidth: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default VitalsLabChart;
