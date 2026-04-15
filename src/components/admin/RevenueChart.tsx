import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { DepartmentRevenue } from '../../types/admin.types';
import { formatIndianNumber } from '../../utils/formatCurrency';
import { BarChart3 } from 'lucide-react';

interface RevenueChartProps {
  data: DepartmentRevenue[];
}

const COLORS = [
  '#2563eb', '#0d9488', '#7c3aed', '#db2777', '#d97706',
  '#059669', '#dc2626', '#6366f1',
];

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-xl text-sm">
        <p className="font-semibold text-gray-900 mb-1">{label}</p>
        <p className="text-blue-600">Revenue: {formatIndianNumber(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card p-5">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Revenue by Department</h3>
          <p className="text-xs text-gray-500">This month</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} layout="vertical" barSize={18}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
          <XAxis
            type="number"
            tickFormatter={(v) => formatIndianNumber(v)}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="department"
            type="category"
            width={100}
            tick={{ fontSize: 11, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
