import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import { OPDTrendPoint } from '../../types/admin.types';
import { TrendingUp } from 'lucide-react';

interface OPDTrendChartProps {
  data: OPDTrendPoint[];
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-xl text-sm">
        <p className="font-semibold text-gray-900 mb-1">{label}</p>
        <p className="text-teal-600">{payload[0].value} patients</p>
      </div>
    );
  }
  return null;
};

export default function OPDTrendChart({ data }: OPDTrendChartProps) {
  const peak = data.reduce((max, d) => (d.count > max.count ? d : max), data[0]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card p-5">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-teal-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">OPD Patient Trend</h3>
          <p className="text-xs text-gray-500">Last 7 days — Peak: {peak?.date} ({peak?.count})</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#0d9488"
            strokeWidth={2.5}
            dot={{ fill: '#0d9488', r: 4, strokeWidth: 2, stroke: 'white' }}
            activeDot={{ r: 6, fill: '#0d9488' }}
          />
          {peak && (
            <ReferenceDot
              x={peak.date}
              y={peak.count}
              r={6}
              fill="#f97316"
              stroke="white"
              strokeWidth={2}
              label={{ value: 'Peak', position: 'top', fill: '#f97316', fontSize: 11 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
