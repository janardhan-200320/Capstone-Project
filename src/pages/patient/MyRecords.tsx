import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/shared/Badge';
import { FileText, Pill } from 'lucide-react';
import { MedicalRecord, Prescription } from '../../types/patient.types';
import { formatDate } from '../../utils/formatDate';
import PrescriptionViewComp from '../../components/doctor/PrescriptionView';

const mockRecords: MedicalRecord[] = [
  {
    id: 'r1',
    date: '2026-03-15',
    diagnosis: 'Hypertensive Emergency',
    doctorName: 'Dr. Arjun Mehta',
    department: 'Cardiology',
    notes: 'BP controlled with IV antihypertensives. Switched to oral Amlodipine 5mg. Follow-up in 2 weeks.',
  },
  {
    id: 'r2',
    date: '2025-11-10',
    diagnosis: 'Type 2 Diabetes Mellitus',
    doctorName: 'Dr. Priya Rao',
    department: 'Endocrinology',
    notes: 'HbA1c: 7.8%. Started on Metformin 500mg twice daily. Dietary counselling advised.',
  },
  {
    id: 'r3',
    date: '2025-06-20',
    diagnosis: 'Viral Upper Respiratory Tract Infection',
    doctorName: 'Dr. Rahul Gupta',
    department: 'General Medicine',
    notes: 'Symptomatic treatment. Rest and hydration advised. Follow up if no improvement in 5 days.',
  },
];

const mockPrescriptions: Prescription[] = [
  {
    id: 'rx100',
    patientId: 'me',
    doctorId: 'd1',
    doctorName: 'Dr. Arjun Mehta',
    date: '2026-03-15',
    drugs: [
      { drugName: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', durationDays: 90, instructions: 'In the morning' },
      { drugName: 'Losartan', dosage: '50mg', frequency: 'Once daily', durationDays: 90 },
    ],
    notes: 'Monitor BP twice daily. Return if systolic > 160.',
    status: 'Active',
  },
];

export default function MyRecords() {
  return (
    <DashboardLayout pageTitle="My Medical Records">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Medical History */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-teal-600" />
            <h2 className="font-bold text-gray-900">Visit History</h2>
          </div>
          <div className="space-y-4">
            {mockRecords.map((record) => (
              <div key={record.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">{record.diagnosis}</p>
                    <p className="text-sm text-gray-500">{record.doctorName} • {record.department}</p>
                  </div>
                  <Badge variant="info">{formatDate(record.date)}</Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{record.notes}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Prescriptions */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Pill className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-gray-900">Prescriptions</h2>
          </div>
          <PrescriptionViewComp prescriptions={mockPrescriptions} />
        </section>
      </div>
    </DashboardLayout>
  );
}
