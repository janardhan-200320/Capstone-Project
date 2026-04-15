export interface Bed {
  id: string;
  bedNumber: string;
  ward: string;
  status: 'Occupied' | 'Vacant' | 'Cleaning' | 'Reserved';
  patientId?: string;
  patientName?: string;
  vitalStatus: 'Alert' | 'Monitor' | 'Stable' | null;
  admittedAt?: string;
}

export interface VitalsReading {
  patientId: string;
  patientName: string;
  bedNumber: string;
  timestamp: string;
  heartRate: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  spo2: number;
  temperature: number;
  isAbnormal: boolean;
}

export interface MedicationSchedule {
  id: string;
  patientId: string;
  patientName: string;
  bedNumber: string;
  drugName: string;
  dosage: string;
  scheduledTime: string;
  status: 'Pending' | 'Administered' | 'Missed';
}

export interface LabTest {
  id: string;
  patientId: string;
  patientName: string;
  testName: string;
  orderedAt: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Critical';
  result?: string;
}

export interface ShiftTask {
  id: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
  assignedTo?: string;
  dueTime?: string;
}
