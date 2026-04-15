import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PatientRecord from '../../components/doctor/PatientRecord';
import DiagnosisAssist from '../../components/doctor/DiagnosisAssist';
import DrugChecker from '../../components/doctor/DrugChecker';
import VoiceNotes from '../../components/doctor/VoiceNotes';
import EPrescription from '../../components/doctor/EPrescription';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Patient } from '../../types/patient.types';
import { AIdiagnosis, DrugInteraction } from '../../types/doctor.types';
import { DrugEntry } from '../../types/patient.types';

// Mock patient data
const mockPatient: Patient = {
  id: 'p1',
  fullName: 'Priya Sharma',
  dateOfBirth: '1979-03-12',
  gender: 'Female',
  bloodGroup: 'B+',
  phone: '+91 98765 43210',
  email: 'priya.sharma@email.com',
  address: '42 Park Avenue, Mumbai 400001',
  allergies: ['Penicillin', 'Sulfonamides'],
  insuranceId: 'HDFC-MED-2024-7823',
  emergencyContactName: 'Ravi Sharma',
  emergencyContactPhone: '+91 98765 11111',
  medicalHistory: [
    {
      id: 'h1',
      date: '2025-11-10',
      diagnosis: 'Type 2 Diabetes Mellitus',
      doctorName: 'Dr. Mehta',
      department: 'Endocrinology',
      notes: 'Well-controlled on Metformin 500mg BD',
      attachments: [],
    },
    {
      id: 'h2',
      date: '2024-06-22',
      diagnosis: 'Essential Hypertension',
      doctorName: 'Dr. Rao',
      department: 'Cardiology',
      notes: 'On Amlodipine 5mg OD',
      attachments: [],
    },
  ],
  prescriptions: [
    {
      id: 'rx1',
      patientId: 'p1',
      doctorId: 'd1',
      doctorName: 'Dr. Mehta',
      date: '2025-11-10',
      drugs: [
        { drugName: 'Metformin', dosage: '500mg', frequency: 'Twice daily', durationDays: 90 },
        { drugName: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', durationDays: 90 },
      ],
      notes: 'Monitor HbA1c every 3 months',
      status: 'Active',
    },
  ],
  appointments: [],
};

const mockDiagnoses: AIdiagnosis[] = [
  { condition: 'Acute Myocardial Infarction', confidence: 0.78, icdCode: 'I21.9', description: 'High likelihood based on presenting symptoms' },
  { condition: 'Unstable Angina', confidence: 0.62, icdCode: 'I20.0' },
  { condition: 'GERD with atypical presentation', confidence: 0.24, icdCode: 'K21.9' },
];

const mockInteractions: DrugInteraction[] = [
  {
    drug1: 'Metformin',
    drug2: 'Aspirin',
    severity: 'Minor',
    description: 'May slightly reduce Metformin absorption. Monitor blood glucose.',
  },
];

// Simple toast utility replacement
const showToast = (msg: string) => alert(msg);

export default function ConsultationPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [prescriptionSaved, setPrescriptionSaved] = useState(false);

  const handleSavePrescription = async (drugs: DrugEntry[], notes: string) => {
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise((r) => setTimeout(r, 1500));
      setPrescriptionSaved(true);
      setTimeout(() => setPrescriptionSaved(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout pageTitle="Consultation">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Active Consultation</h2>
          <p className="text-sm text-gray-500">{mockPatient.fullName}</p>
        </div>
        {prescriptionSaved && (
          <div className="ml-auto flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 text-sm font-medium animate-fade-in">
            <CheckCircle className="w-4 h-4" />
            Prescription saved!
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Patient history */}
        <div className="space-y-4">
          <PatientRecord patient={mockPatient} />
        </div>

        {/* Right: Active consultation tools */}
        <div className="space-y-4">
          <VoiceNotes />
          <DiagnosisAssist diagnoses={mockDiagnoses} patientName={mockPatient.fullName} />
          <DrugChecker
            interactions={mockInteractions}
            checkedDrugs={mockPatient.prescriptions.flatMap((p) => p.drugs.map((d) => d.drugName))}
          />
          <EPrescription
            patientId={mockPatient.id}
            patientName={mockPatient.fullName}
            onSave={handleSavePrescription}
            isSaving={isSaving}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
