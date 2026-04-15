import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import DataTable from '../../components/shared/DataTable';
import Badge from '../../components/shared/Badge';
import InventoryAlerts from '../../components/admin/InventoryAlerts';
import { InventoryItem } from '../../types/admin.types';
import { Package } from 'lucide-react';

const inventoryData: InventoryItem[] = [
  { id: 'i1', name: 'Amoxicillin 500mg', category: 'Drug', currentStock: 120, unit: 'strips', reorderLevel: 200, daysRemaining: 6, aiForcastNote: 'Reorder immediately', status: 'Critical' },
  { id: 'i2', name: 'N95 Masks', category: 'Supply', currentStock: 450, unit: 'pcs', reorderLevel: 500, daysRemaining: 11, aiForcastNote: 'Seasonal surge expected', status: 'Low' },
  { id: 'i3', name: 'Glucose Strips', category: 'Supply', currentStock: 800, unit: 'pcs', reorderLevel: 400, daysRemaining: 18, aiForcastNote: 'Adequate stock', status: 'OK' },
  { id: 'i4', name: 'IV Cannula 20G', category: 'Supply', currentStock: 200, unit: 'pcs', reorderLevel: 300, daysRemaining: 9, aiForcastNote: 'Stock-out in 9 days', status: 'Low' },
  { id: 'i5', name: 'Metformin 500mg', category: 'Drug', currentStock: 600, unit: 'tabs', reorderLevel: 400, daysRemaining: 22, aiForcastNote: 'Stock sufficient', status: 'OK' },
  { id: 'i6', name: 'Surgical Gloves L', category: 'Supply', currentStock: 1200, unit: 'pairs', reorderLevel: 600, daysRemaining: 30, aiForcastNote: 'Adequate stock', status: 'OK' },
  { id: 'i7', name: 'Ceftriaxone 1g', category: 'Drug', currentStock: 80, unit: 'vials', reorderLevel: 150, daysRemaining: 5, aiForcastNote: 'Critical — order now', status: 'Critical' },
];

export default function InventoryPage() {
  return (
    <DashboardLayout pageTitle="Inventory Management">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center">
          <Package className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Inventory Management</h2>
          <p className="text-sm text-gray-500">AI-forecasted stock levels and reorder alerts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <DataTable
            columns={[
              { key: 'name', header: 'Item Name', sortable: true },
              { key: 'category', header: 'Category' },
              { key: 'currentStock', header: 'Stock', sortable: true, render: (row) => `${row.currentStock} ${row.unit}` },
              { key: 'daysRemaining', header: 'Days Left', sortable: true, render: (row) => (
                <span className={row.daysRemaining < 8 ? 'text-red-600 font-bold' : 'text-gray-700'}>
                  {row.daysRemaining}d
                </span>
              )},
              { key: 'status', header: 'Status', render: (row) => (
                <Badge variant={row.status === 'Critical' ? 'critical' : row.status === 'Low' ? 'warning' : 'stable'}>
                  {row.status}
                </Badge>
              )},
            ]}
            data={inventoryData}
            searchable
            searchPlaceholder="Search inventory..."
          />
        </div>
        <InventoryAlerts items={inventoryData} />
      </div>
    </DashboardLayout>
  );
}
