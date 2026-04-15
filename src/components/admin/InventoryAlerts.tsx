import React from 'react';
import { InventoryItem } from '../../types/admin.types';
import Badge from '../shared/Badge';
import { Package, Sparkles, AlertTriangle } from 'lucide-react';

interface InventoryAlertsProps {
  items: InventoryItem[];
}

const statusVariant: Record<string, 'critical' | 'warning' | 'stable'> = {
  Critical: 'critical',
  Low: 'warning',
  OK: 'stable',
};

export default function InventoryAlerts({ items }: InventoryAlertsProps) {
  const alerts = items.filter((i) => i.status !== 'OK');

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
          <Package className="w-4 h-4 text-orange-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Inventory Alerts</h3>
          <p className="text-xs text-gray-500">{alerts.length} items need attention</p>
        </div>
        <Badge variant="ai" className="ml-auto">
          <Sparkles className="w-3 h-3" />AI Forecast
        </Badge>
      </div>

      <div className="divide-y divide-gray-50 max-h-64 overflow-y-auto custom-scrollbar">
        {items.map((item) => (
          <div
            key={item.id}
            className={`px-5 py-3.5 ${item.status === 'Critical' ? 'bg-red-50/50' : item.status === 'Low' ? 'bg-amber-50/30' : ''}`}
          >
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="flex items-center gap-1.5">
                  {item.status !== 'OK' && (
                    <AlertTriangle className={`w-3.5 h-3.5 ${item.status === 'Critical' ? 'text-red-500' : 'text-amber-500'}`} />
                  )}
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {item.category} • Stock: {item.currentStock} {item.unit}
                </p>
              </div>
              <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
            </div>

            {/* Stock bar */}
            <div className="mt-2 mb-1">
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    item.status === 'Critical' ? 'bg-red-500' : item.status === 'Low' ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                  style={{
                    width: `${Math.min(100, (item.currentStock / (item.reorderLevel * 3)) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <p className="text-xs text-orange-600 mt-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {item.aiForcastNote}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
