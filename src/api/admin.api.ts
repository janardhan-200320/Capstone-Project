import axiosInstance from './axiosInstance';
import {
  DepartmentRevenue,
  InventoryItem,
  ComplianceItem,
  StaffOverview,
  OPDTrendPoint,
  AdminStats,
} from '../types/admin.types';

export const adminApi = {
  getAdminStats: async (): Promise<AdminStats> => {
    const { data } = await axiosInstance.get<AdminStats>('/admin/stats');
    return data;
  },

  getRevenue: async (period = 'monthly'): Promise<DepartmentRevenue[]> => {
    const { data } = await axiosInstance.get<DepartmentRevenue[]>('/admin/revenue', {
      params: { period },
    });
    return data;
  },

  getInventory: async (): Promise<InventoryItem[]> => {
    const { data } = await axiosInstance.get<InventoryItem[]>('/admin/inventory');
    return data;
  },

  updateInventory: async (itemId: string, quantity: number): Promise<InventoryItem> => {
    const { data } = await axiosInstance.patch<InventoryItem>(`/admin/inventory/${itemId}`, {
      quantity,
    });
    return data;
  },

  getStaffOverview: async (): Promise<StaffOverview> => {
    const { data } = await axiosInstance.get<StaffOverview>('/admin/staff/overview');
    return data;
  },

  getCompliance: async (): Promise<ComplianceItem[]> => {
    const { data } = await axiosInstance.get<ComplianceItem[]>('/admin/compliance');
    return data;
  },

  getOPDTrend: async (days = 7): Promise<OPDTrendPoint[]> => {
    const { data } = await axiosInstance.get<OPDTrendPoint[]>('/admin/opd-trend', {
      params: { days },
    });
    return data;
  },

  exportReport: async (type: 'pdf' | 'excel', reportType: string): Promise<Blob> => {
    const { data } = await axiosInstance.get('/admin/reports/export', {
      params: { type, reportType },
      responseType: 'blob',
    });
    return data;
  },
};
