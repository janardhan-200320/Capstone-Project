export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  doctorName: string;
  department: string;
  notes: string;
  attachments?: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  timeSlot: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  reason: string;
}

export interface DrugEntry {
  drugName: string;
  dosage: string;
  frequency: string;
  durationDays: number;
  instructions?: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  drugs: DrugEntry[];
  notes: string;
  status: 'Active' | 'Completed' | 'Cancelled';
}

export interface Patient {
  id: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  allergies: string[];
  insuranceId?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalHistory: MedicalRecord[];
  prescriptions: Prescription[];
  appointments: Appointment[];
}

export interface Bill {
  id: string;
  patientId: string;
  date: string;
  totalAmount: number;
  paidAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Insurance';
  items: BillItem[];
}

export interface BillItem {
  description: string;
  amount: number;
  quantity: number;
}
