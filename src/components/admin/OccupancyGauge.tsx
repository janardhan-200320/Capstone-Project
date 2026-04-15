import React from 'react';
import { BedDouble, Percent } from 'lucide-react';

interface OccupancyGaugeProps {
  percentage: number;
  occupiedBeds: number;
  totalBeds: number;
}

export default function OccupancyGauge({ percentage, occupiedBeds, totalBeds }: OccupancyGaugeProps) {
  const color =
    percentage >= 90 ? '#ef4444' : percentage >= 70 ? '#f59e0b' : '#10b981';

  // SVG circle gauge
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card p-5 flex flex-col items-center">
      <div className="flex items-center gap-2.5 mb-4 self-start w-full">
        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
          <BedDouble className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Bed Occupancy</h3>
          <p className="text-xs text-gray-500">{occupiedBeds}/{totalBeds} beds occupied</p>
        </div>
      </div>

      <div className="relative flex items-center justify-center my-2">
        <svg width="140" height="140" viewBox="0 0 140 140">
          {/* Background circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#f3f4f6"
            strokeWidth="12"
          />
          {/* Progress circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 70 70)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-3xl font-bold" style={{ color }}>
            {percentage}%
          </p>
          <p className="text-xs text-gray-400">occupancy</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 w-full mt-2 text-center">
        <div>
          <p className="text-lg font-bold text-green-600">{totalBeds - occupiedBeds}</p>
          <p className="text-xs text-gray-400">Vacant</p>
        </div>
        <div>
          <p className="text-lg font-bold text-blue-600">{occupiedBeds}</p>
          <p className="text-xs text-gray-400">Occupied</p>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-700">{totalBeds}</p>
          <p className="text-xs text-gray-400">Total</p>
        </div>
      </div>
    </div>
  );
}
