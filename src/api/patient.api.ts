import axiosInstance from './axiosInstance';
import { Patient, Appointment, Prescription, Bill } from '../types/patient.types';
import { PatientQueueItem } from '../types/doctor.types';

export const patientApi = {
  getPatientProfile: async (patientId: string): Promise<Patient> => {
    const { data } = await axiosInstance.get<Patient>(`/patients/${patientId}`);
    return data;
  },

  getRecord: async (patientId: string): Promise<Patient> => {
    const { data } = await axiosInstance.get<Patient>(`/patients/${patientId}/record`);
    return data;
  },

  getTodaysQueue: async (doctorId: string): Promise<PatientQueueItem[]> => {
    const { data } = await axiosInstance.get<PatientQueueItem[]>(`/doctors/${doctorId}/queue/today`);
    return data;
  },

  getAllAppointments: async (patientId: string): Promise<Appointment[]> => {
    const { data } = await axiosInstance.get<Appointment[]>(`/patients/${patientId}/appointments`);
    return data;
  },

  bookAppointment: async (appointmentData: Omit<Appointment, 'id' | 'status' | 'doctorName'>): Promise<Appointment> => {
    const { data } = await axiosInstance.post<Appointment>('/appointments', appointmentData);
    return data;
  },

  cancelAppointment: async (appointmentId: string): Promise<void> => {
    await axiosInstance.patch(`/appointments/${appointmentId}/cancel`);
  },

  getPrescriptions: async (patientId: string): Promise<Prescription[]> => {
    const { data } = await axiosInstance.get<Prescription[]>(`/patients/${patientId}/prescriptions`);
    return data;
  },

  getBills: async (patientId: string): Promise<Bill[]> => {
    const { data } = await axiosInstance.get<Bill[]>(`/patients/${patientId}/bills`);
    return data;
  },

  payBill: async (billId: string, amount: number): Promise<Bill> => {
    const { data } = await axiosInstance.post<Bill>(`/bills/${billId}/pay`, { amount });
    return data;
  },

  getAvailableSlots: async (doctorId: string, date: string): Promise<string[]> => {
    const { data } = await axiosInstance.get<string[]>(`/doctors/${doctorId}/slots`, { params: { date } });
    return data;
  },
};
