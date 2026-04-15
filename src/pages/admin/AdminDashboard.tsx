import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/shared/StatCard';
import RevenueChart from '../../components/admin/RevenueChart';
import OPDTrendChart from '../../components/admin/OPDTrendChart';
import InventoryAlerts from '../../components/admin/InventoryAlerts';
import StaffOverview from '../../components/admin/StaffOverview';
import CompliancePanel from '../../components/admin/CompliancePanel';
import OccupancyGauge from '../../components/admin/OccupancyGauge';
import { IndianRupee, BedDouble, FileText, Users } from 'lucide-react';
import { formatIndianNumber } from '../../utils/formatCurrency';
import {
  DepartmentRevenue,
  InventoryItem,
  ComplianceItem,
  StaffOverview as StaffOverviewType,
  OPDTrendPoint,
} from '../../types/admin.types';

// Mock data
const revenueData: DepartmentRevenue[] = [
  { department: 'Cardiology', revenue: 4850000, consultations: 124, month: 'April 2026' },
  { department: 'Orthopaedics', revenue: 3200000, consultations: 98, month: 'April 2026' },
  { department: 'Neurology', revenue: 2900000, consultations: 76, month: 'April 2026' },
  { department: 'Oncology', revenue: 5100000, consultations: 54, month: 'April 2026' },
  { department: 'Paediatrics', revenue: 1800000, consultations: 210, month: 'April 2026' },
  { department: 'Gynaecology', revenue: 2300000, consultations: 165, month: 'April 2026' },
  { department: 'General Surgery', revenue: 3700000, consultations: 88, month: 'April 2026' },
];

const inventoryItems: InventoryItem[] = [
  { id: 'i1', name: 'Amoxicillin 500mg', category: 'Drug', currentStock: 120, unit: 'strips', reorderLevel: 200, daysRemaining: 6, aiForcastNote: 'Consumption rate up 40% — reorder immediately', status: 'Critical' },
  { id: 'i2', name: 'N95 Respirator Masks', category: 'Supply', currentStock: 450, unit: 'pcs', reorderLevel: 500, daysRemaining: 11, aiForcastNote: 'Seasonal surge predicted — reorder in 7 days', status: 'Low' },
  { id: 'i3', name: 'Glucose Strips', category: 'Supply', currentStock: 800, unit: 'pcs', reorderLevel: 400, daysRemaining: 18, aiForcastNote: 'Adequate stock — reorder next cycle', status: 'OK' },
  { id: 'i4', name: 'IV Cannula 20G', category: 'Supply', currentStock: 200, unit: 'pcs', reorderLevel: 300, daysRemaining: 9, aiForcastNote: 'Low trend detected. Forecast stock-out in 9 days', status: 'Low' },
  { id: 'i5', name: 'Metformin 500mg', category: 'Drug', currentStock: 600, unit: 'tabs', reorderLevel: 400, daysRemaining: 22, aiForcastNote: 'Stock sufficient for 3 weeks', status: 'OK' },
];

const staffData: StaffOverviewType = {
  doctorsOnDuty: 18,
  nursesOnDuty: 42,
  avgConsultationsPerDoctor: 14,
  pendingLeaveRequests: 7,
  aiStaffingNote: 'AI predicts high OPD load on 18–19 Apr. Consider scheduling 2 additional doctors for general medicine ward.',
};

const complianceItems: ComplianceItem[] = [
  { id: 'c1', title: 'DPDP Act Compliance Audit', description: 'Annual data protection audit under Digital Personal Data Protection Act 2023', status: 'Flag', lastChecked: '2026-03-01', dueDate: '2026-04-30' },
  { id: 'c2', title: 'Fire Safety Certification', description: 'Annual fire safety drill and building compliance', status: 'Expiring', lastChecked: '2026-02-15', dueDate: '2026-05-15' },
  { id: 'c3', title: 'HL7 FHIR Export', description: 'Monthly patient data export for insurance reconciliation', status: 'OK', lastChecked: '2026-04-01' },
  { id: 'c4', title: 'HIPAA Training Completion', description: 'Annual staff privacy and security training', status: 'OK', lastChecked: '2026-01-20' },
  { id: 'c5', title: 'Medical Waste Disposal', description: 'Bio-medical waste disposal compliance certificate', status: 'OK', lastChecked: '2026-04-05' },
];

const opdTrend: OPDTrendPoint[] = [
  { date: 'Apr 9', count: 142 },
  { date: 'Apr 10', count: 178 },
  { date: 'Apr 11', count: 196, isPeak: true },
  { date: 'Apr 12', count: 165 },
  { date: 'Apr 13', count: 153 },
  { date: 'Apr 14', count: 187 },
  { date: 'Apr 15', count: 171 },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout pageTitle="Admin Dashboard">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Hospital Operations Overview 🏥</h2>
        <p className="text-sm text-gray-500 mt-0.5">April 2026 • Real-time analytics & compliance</p>
      </div>

      {/* Top stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Monthly Revenue"
          value={formatIndianNumber(23850000)}
          subtitle="April 2026"
          trend="up"
          trendValue="+12% vs March"
          icon={<IndianRupee className="w-5 h-5 text-green-600" />}
          iconBgClass="bg-green-50"
        />
        <StatCard
          title="Bed Occupancy"
          value="82%"
          subtitle="232/280 occupied"
          trend="up"
          trendValue="+5% this week"
          icon={<BedDouble className="w-5 h-5 text-indigo-600" />}
          iconBgClass="bg-indigo-50"
        />
        <StatCard
          title="Insurance Claims"
          value={formatIndianNumber(7200000)}
          subtitle="Pending processing"
          trend="down"
          trendValue="-8% from last month"
          icon={<FileText className="w-5 h-5 text-amber-600" />}
          iconBgClass="bg-amber-50"
          valueClass="text-amber-700"
        />
        <StatCard
          title="OPD Today"
          value={171}
          subtitle="Patients seen"
          trend="up"
          trendValue="+14 from yesterday"
          icon={<Users className="w-5 h-5 text-blue-600" />}
          iconBgClass="bg-blue-50"
        />
      </div>

      {/* Row 2: Revenue chart + Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <RevenueChart data={revenueData} />
        <InventoryAlerts items={inventoryItems} />
      </div>

      {/* Row 3: Staff + OPD Trend + Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <StaffOverview data={staffData} />
        <OPDTrendChart data={opdTrend} />
        <CompliancePanel items={complianceItems} />
      </div>

      {/* Occupancy gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OccupancyGauge percentage={82} occupiedBeds={232} totalBeds={280} />
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Generate Revenue Report', icon: '📊', action: 'Export to PDF' },
              { label: 'Review Leave Requests', icon: '📅', action: '7 pending' },
              { label: 'Update Inventory', icon: '📦', action: '2 critical items' },
              { label: 'Compliance Audit', icon: '🛡️', action: 'Due Apr 30' },
            ].map((item) => (
              <div
                key={item.label}
                className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <span className="text-2xl">{item.icon}</span>
                <p className="text-sm font-medium text-gray-900 mt-2">{item.label}</p>
                <p className="text-xs text-blue-600 mt-0.5">{item.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
