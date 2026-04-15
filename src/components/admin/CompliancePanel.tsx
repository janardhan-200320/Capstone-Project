import React from 'react';
import { ComplianceItem } from '../../types/admin.types';
import Badge from '../shared/Badge';
import { Shield, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

interface CompliancePanelProps {
  items: ComplianceItem[];
}

const statusVariant: Record<string, 'stable' | 'critical' | 'warning'> = {
  OK: 'stable',
  Flag: 'critical',
  Expiring: 'warning',
};

const statusIcon: Record<string, React.ReactNode> = {
  OK: <CheckCircle className="w-4 h-4 text-green-500" />,
  Flag: <AlertTriangle className="w-4 h-4 text-red-500" />,
  Expiring: <Clock className="w-4 h-4 text-amber-500" />,
};

export default function CompliancePanel({ items }: CompliancePanelProps) {
  const flags = items.filter((i) => i.status !== 'OK').length;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <Shield className="w-4 h-4 text-green-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Compliance Status</h3>
          <p className="text-xs text-gray-500">{flags} items need attention</p>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {items.map((item) => (
          <div
            key={item.id}
            className={`px-5 py-3.5 ${item.status === 'Flag' ? 'bg-red-50/50' : item.status === 'Expiring' ? 'bg-amber-50/30' : ''}`}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex-shrink-0">{statusIcon[item.status]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                  <span>Last checked: {formatDate(item.lastChecked)}</span>
                  {item.dueDate && (
                    <span className={item.status === 'Expiring' ? 'text-amber-600 font-medium' : ''}>
                      Due: {formatDate(item.dueDate)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
