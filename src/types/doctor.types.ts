import { DrugEntry, Prescription } from './patient.types';

export interface TimeSlot {
  id: string;
  time: string;
  isAvailable: boolean;
}

export interface Doctor {
  id: string;
  fullName: string;
  specialisation: string;
  department: string;
  qualifications: string[];
  availableSlots: TimeSlot[];
  consultationsToday?: number;
  pendingReports?: number;
}

export interface PatientQueueItem {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  appointmentTime: string;
  urgency: 'Urgent' | 'Routine' | 'Monitor';
  reason: string;
  waitingMinutes: number;
}

export interface AIdiagnosis {
  condition: string;
  confidence: number; // 0 to 1
  icdCode: string;
  description?: string;
}

export interface DrugInteraction {
  drug1: string;
  drug2: string;
  severity: 'Minor' | 'Moderate' | 'Major';
  description: string;
}

export interface AIRiskAlert {
  patientId: string;
  patientName: string;
  riskType: string;
  riskPercentage: number;
  urgency: 'High' | 'Medium' | 'Low';
}

export { DrugEntry, Prescription };
