import React from 'react';
import { clsx } from 'clsx';

type BadgeVariant = 'critical' | 'warning' | 'stable' | 'info' | 'ai' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  critical: 'bg-red-100 text-red-700 border border-red-200',
  warning: 'bg-amber-100 text-amber-700 border border-amber-200',
  stable: 'bg-green-100 text-green-700 border border-green-200',
  info: 'bg-blue-100 text-blue-700 border border-blue-200',
  ai: 'bg-orange-100 text-orange-700 border border-orange-200 shadow-ai-glow',
  default: 'bg-gray-100 text-gray-700 border border-gray-200',
};

const dotClasses: Record<BadgeVariant, string> = {
  critical: 'bg-red-500',
  warning: 'bg-amber-500',
  stable: 'bg-green-500',
  info: 'bg-blue-500',
  ai: 'bg-orange-500',
  default: 'bg-gray-500',
};

export default function Badge({ variant = 'default', children, className, dot }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantClasses[variant],
        className
      )}
    >
      {dot && (
        <span className={clsx('w-1.5 h-1.5 rounded-full', dotClasses[variant])} />
      )}
      {children}
    </span>
  );
}
