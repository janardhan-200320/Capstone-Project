export interface DepartmentRevenue {
  department: string;
  revenue: number;
  consultations: number;
  month: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Drug' | 'Supply' | 'Equipment';
  currentStock: number;
  unit: string;
  reorderLevel: number;
  daysRemaining: number;
  aiForcastNote: string;
  status: 'OK' | 'Low' | 'Critical';
}

export interface ComplianceItem {
  id: string;
  title: string;
  description: string;
  status: 'OK' | 'Flag' | 'Expiring';
  dueDate?: string;
  lastChecked: string;
}

export interface StaffOverview {
  doctorsOnDuty: number;
  nursesOnDuty: number;
  avgConsultationsPerDoctor: number;
  pendingLeaveRequests: number;
  aiStaffingNote: string;
}

export interface OPDTrendPoint {
  date: string;
  count: number;
  isPeak?: boolean;
}

export interface AdminStats {
  monthlyRevenue: number;
  bedOccupancyPercentage: number;
  pendingInsuranceClaims: number;
  opdCountToday: number;
}
