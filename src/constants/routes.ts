// All route path constants for the HMS application

export const ROUTES = {
  // Auth
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',

  // Patient
  PATIENT_DASHBOARD: '/patient/dashboard',
  PATIENT_BOOK_APPOINTMENT: '/patient/book-appointment',
  PATIENT_RECORDS: '/patient/records',
  PATIENT_BILLS: '/patient/bills',

  // Doctor
  DOCTOR_DASHBOARD: '/doctor/dashboard',
  DOCTOR_CONSULTATION: '/doctor/consultation/:patientId',
  DOCTOR_PRESCRIPTIONS: '/doctor/prescriptions',

  // Nurse
  NURSE_DASHBOARD: '/nurse/dashboard',
  NURSE_HANDOVER: '/nurse/handover',

  // Admin
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_INVENTORY: '/admin/inventory',
  ADMIN_STAFF: '/admin/staff',
  ADMIN_REPORTS: '/admin/reports',
} as const;

export type UserRole = 'patient' | 'doctor' | 'nurse' | 'admin';

export const ROLE_DASHBOARDS: Record<UserRole, string> = {
  patient: ROUTES.PATIENT_DASHBOARD,
  doctor: ROUTES.DOCTOR_DASHBOARD,
  nurse: ROUTES.NURSE_DASHBOARD,
  admin: ROUTES.ADMIN_DASHBOARD,
};
