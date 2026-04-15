import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PrescriptionView from '../../components/doctor/PrescriptionView';
import { Prescription } from '../../types/patient.types';
import { Pill } from 'lucide-react';

const mockPrescriptions: Prescription[] = [
  {
    id: 'rx1001',
    patientId: 'p1',
    doctorId: 'd1',
    doctorName: 'Dr. Arjun Mehta',
    date: '2026-04-10',
    drugs: [
      { drugName: 'Amoxicillin', dosage: '500mg', frequency: 'Three times daily', durationDays: 7 },
      { drugName: 'Pantoprazole', dosage: '40mg', frequency: 'Once daily', durationDays: 14, instructions: 'Before breakfast' },
    ],
    notes: 'Complete the full course',
    status: 'Active',
  },
  {
    id: 'rx1002',
    patientId: 'p2',
    doctorId: 'd1',
    doctorName: 'Dr. Arjun Mehta',
    date: '2026-04-08',
    drugs: [
      { drugName: 'Metformin', dosage: '500mg', frequency: 'Twice daily', durationDays: 90, instructions: 'After meals' },
    ],
    notes: 'Monitor HbA1c in 3 months',
    status: 'Active',
  },
  {
    id: 'rx1003',
    patientId: 'p3',
    doctorId: 'd1',
    doctorName: 'Dr. Arjun Mehta',
    date: '2026-03-25',
    drugs: [
      { drugName: 'Azithromycin', dosage: '250mg', frequency: 'Once daily', durationDays: 5 },
    ],
    notes: '',
    status: 'Completed',
  },
];

export default function PrescriptionsPage() {
  return (
    <DashboardLayout pageTitle="Prescriptions">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
          <Pill className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Prescription History</h2>
          <p className="text-sm text-gray-500">{mockPrescriptions.length} prescriptions this month</p>
        </div>
      </div>

      <PrescriptionView prescriptions={mockPrescriptions} />
    </DashboardLayout>
  );
}
