import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import RevenueChart from '../../components/admin/RevenueChart';
import OPDTrendChart from '../../components/admin/OPDTrendChart';
import { FileBarChart, Download, Loader2 } from 'lucide-react';
import { DepartmentRevenue, OPDTrendPoint } from '../../types/admin.types';

const revenueData: DepartmentRevenue[] = [
  { department: 'Cardiology', revenue: 4850000, consultations: 124, month: 'April 2026' },
  { department: 'Orthopaedics', revenue: 3200000, consultations: 98, month: 'April 2026' },
  { department: 'Neurology', revenue: 2900000, consultations: 76, month: 'April 2026' },
  { department: 'Oncology', revenue: 5100000, consultations: 54, month: 'April 2026' },
];

const opdData: OPDTrendPoint[] = [
  { date: 'Apr 9', count: 142 },
  { date: 'Apr 10', count: 178 },
  { date: 'Apr 11', count: 196 },
  { date: 'Apr 12', count: 165 },
  { date: 'Apr 13', count: 153 },
  { date: 'Apr 14', count: 187 },
  { date: 'Apr 15', count: 171 },
];

const reportTypes = [
  { id: 'revenue', label: 'Revenue Report', desc: 'Department-wise revenue breakdown' },
  { id: 'opd', label: 'OPD Report', desc: 'Daily outpatient load for the month' },
  { id: 'inventory', label: 'Inventory Report', desc: 'Drug and supply consumption' },
  { id: 'compliance', label: 'Compliance Report', desc: 'Audit status and due dates' },
];

export default function ReportsPage() {
  const [exportingId, setExportingId] = useState<string | null>(null);

  const handleExport = async (id: string, type: 'pdf' | 'excel') => {
    setExportingId(`${id}-${type}`);
    await new Promise((r) => setTimeout(r, 1500));
    setExportingId(null);
    alert(`${type.toUpperCase()} export for "${id}" would be downloaded (backend not connected).`);
  };

  return (
    <DashboardLayout pageTitle="Reports">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
          <FileBarChart className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-sm text-gray-500">Export hospital data in PDF or Excel format</p>
        </div>
      </div>

      {/* Export options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {reportTypes.map((rt) => (
          <div key={rt.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-card">
            <h3 className="font-semibold text-gray-900 mb-1">{rt.label}</h3>
            <p className="text-xs text-gray-500 mb-4">{rt.desc}</p>
            <div className="flex gap-2">
              <button
                id={`export-${rt.id}-pdf`}
                onClick={() => handleExport(rt.id, 'pdf')}
                disabled={!!exportingId}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                {exportingId === `${rt.id}-pdf` ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Download className="w-3 h-3" />
                )}
                PDF
              </button>
              <button
                id={`export-${rt.id}-excel`}
                onClick={() => handleExport(rt.id, 'excel')}
                disabled={!!exportingId}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition-colors disabled:opacity-50"
              >
                {exportingId === `${rt.id}-excel` ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Download className="w-3 h-3" />
                )}
                Excel
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Charts preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        <OPDTrendChart data={opdData} />
      </div>
    </DashboardLayout>
  );
}
