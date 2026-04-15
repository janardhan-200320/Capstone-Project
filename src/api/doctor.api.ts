import axiosInstance from './axiosInstance';
import { Doctor, AIdiagnosis, DrugInteraction, AIRiskAlert } from '../types/doctor.types';
import { Prescription } from '../types/patient.types';

export const doctorApi = {
  getDoctorProfile: async (doctorId: string): Promise<Doctor> => {
    const { data } = await axiosInstance.get<Doctor>(`/doctors/${doctorId}`);
    return data;
  },

  getDoctorSchedule: async (doctorId: string, date: string): Promise<{ slots: string[]; bookedSlots: string[] }> => {
    const { data } = await axiosInstance.get(`/doctors/${doctorId}/schedule`, { params: { date } });
    return data;
  },

  getAIDiagnosis: async (patientId: string, symptoms: string[]): Promise<AIdiagnosis[]> => {
    const { data } = await axiosInstance.post<AIdiagnosis[]>('/ai/diagnosis', { patientId, symptoms });
    return data;
  },

  checkDrugInteractions: async (drugs: string[]): Promise<DrugInteraction[]> => {
    const { data } = await axiosInstance.post<DrugInteraction[]>('/ai/drug-interactions', { drugs });
    return data;
  },

  savePrescription: async (prescription: Omit<Prescription, 'id'>): Promise<Prescription> => {
    const { data } = await axiosInstance.post<Prescription>('/prescriptions', prescription);
    return data;
  },

  getPrescriptionsByDoctor: async (doctorId: string): Promise<Prescription[]> => {
    const { data } = await axiosInstance.get<Prescription[]>(`/doctors/${doctorId}/prescriptions`);
    return data;
  },

  getAIRiskAlerts: async (doctorId: string): Promise<AIRiskAlert[]> => {
    const { data } = await axiosInstance.get<AIRiskAlert[]>(`/doctors/${doctorId}/ai-alerts`);
    return data;
  },

  transcribeNote: async (audioBlob: Blob): Promise<{ transcript: string }> => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'note.webm');
    const { data } = await axiosInstance.post<{ transcript: string }>('/ai/transcribe', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  getAllDoctors: async (): Promise<Doctor[]> => {
    const { data } = await axiosInstance.get<Doctor[]>('/doctors');
    return data;
  },
};
