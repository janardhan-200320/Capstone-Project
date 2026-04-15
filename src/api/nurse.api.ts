import axiosInstance from './axiosInstance';
import { Bed, VitalsReading, MedicationSchedule, LabTest } from '../types/nurse.types';

export const nurseApi = {
  getBedStatus: async (ward?: string): Promise<Bed[]> => {
    const { data } = await axiosInstance.get<Bed[]>('/beds', { params: ward ? { ward } : {} });
    return data;
  },

  updateBedStatus: async (bedId: string, status: Bed['status']): Promise<Bed> => {
    const { data } = await axiosInstance.patch<Bed>(`/beds/${bedId}`, { status });
    return data;
  },

  getMedicationRounds: async (ward?: string): Promise<MedicationSchedule[]> => {
    const { data } = await axiosInstance.get<MedicationSchedule[]>('/medications/rounds', {
      params: ward ? { ward } : {},
    });
    return data;
  },

  markMedicationGiven: async (scheduleId: string): Promise<MedicationSchedule> => {
    const { data } = await axiosInstance.patch<MedicationSchedule>(
      `/medications/rounds/${scheduleId}/administered`
    );
    return data;
  },

  getVitals: async (ward?: string): Promise<VitalsReading[]> => {
    const { data } = await axiosInstance.get<VitalsReading[]>('/vitals', {
      params: ward ? { ward } : {},
    });
    return data;
  },

  recordVitals: async (vitals: Omit<VitalsReading, 'timestamp' | 'isAbnormal'>): Promise<VitalsReading> => {
    const { data } = await axiosInstance.post<VitalsReading>('/vitals', vitals);
    return data;
  },

  getLabTests: async (ward?: string): Promise<LabTest[]> => {
    const { data } = await axiosInstance.get<LabTest[]>('/lab-tests', {
      params: ward ? { ward } : {},
    });
    return data;
  },

  submitHandoverNotes: async (notes: { shiftType: string; notes: string; tasks: string[] }): Promise<void> => {
    await axiosInstance.post('/handover', notes);
  },
};
