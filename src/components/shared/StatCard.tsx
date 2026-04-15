import React from 'react';
import { clsx } from 'clsx';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
  iconBgClass?: string;
  className?: string;
  valueClass?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  iconBgClass = 'bg-blue-50',
  className,
  valueClass,
}: StatCardProps) {
  const trendIcon = {
    up: <TrendingUp className="w-3.5 h-3.5" />,
    down: <TrendingDown className="w-3.5 h-3.5" />,
    neutral: <Minus className="w-3.5 h-3.5" />,
  };

  const trendColorClass = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-500',
  };

  return (
    <div
      className={clsx(
        'bg-white border border-gray-200 rounded-xl p-5 shadow-card hover:shadow-card-hover transition-shadow duration-200 animate-fade-in',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p
            className={clsx(
              'text-2xl font-bold text-gray-900 tracking-tight',
              valueClass
            )}
          >
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          )}
          {trend && trendValue && (
            <div
              className={clsx(
                'inline-flex items-center gap-1 mt-2 text-xs font-medium',
                trendColorClass[trend]
              )}
            >
              {trendIcon[trend]}
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        {icon && (
          <div
            className={clsx(
              'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ml-3',
              iconBgClass
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
