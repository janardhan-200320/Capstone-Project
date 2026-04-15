import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/shared/StatCard';
import PatientQueue from '../../components/doctor/PatientQueue';
import DiagnosisAssist from '../../components/doctor/DiagnosisAssist';
import DrugChecker from '../../components/doctor/DrugChecker';
import VoiceNotes from '../../components/doctor/VoiceNotes';
import Badge from '../../components/shared/Badge';
import {
  Users,
  FileText,
  Brain,
  ClipboardList,
  AlertTriangle,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { PatientQueueItem, AIdiagnosis, AIRiskAlert, DrugInteraction } from '../../types/doctor.types';
import { useAuthStore } from '../../store/authStore';

// Mock data
const mockPatients: PatientQueueItem[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'Priya Sharma',
    age: 45,
    gender: 'Female',
    appointmentTime: '09:00 AM',
    urgency: 'Urgent',
    reason: 'Chest pain since morning',
    waitingMinutes: 5,
  },
  {
    id: '2',
    patientId: 'p2',
    patientName: 'Rajesh Kumar',
    age: 32,
    gender: 'Male',
    appointmentTime: '09:30 AM',
    urgency: 'Routine',
    reason: 'Follow-up for diabetes',
    waitingMinutes: 20,
  },
  {
    id: '3',
    patientId: 'p3',
    patientName: 'Anita Patel',
    age: 67,
    gender: 'Female',
    appointmentTime: '10:00 AM',
    urgency: 'Monitor',
    reason: 'Post-surgery checkup',
    waitingMinutes: 35,
  },
  {
    id: '4',
    patientId: 'p4',
    patientName: 'Suresh Mehta',
    age: 55,
    gender: 'Male',
    appointmentTime: '10:30 AM',
    urgency: 'Routine',
    reason: 'Seasonal allergies',
    waitingMinutes: 60,
  },
  {
    id: '5',
    patientId: 'p5',
    patientName: 'Kavita Nair',
    age: 28,
    gender: 'Female',
    appointmentTime: '11:00 AM',
    urgency: 'Monitor',
    reason: 'Recurring migraines',
    waitingMinutes: 90,
  },
];

const mockDiagnoses: AIdiagnosis[] = [
  { condition: 'Acute Myocardial Infarction', confidence: 0.78, icdCode: 'I21.9', description: 'ST-elevation pattern detected in symptoms' },
  { condition: 'Unstable Angina', confidence: 0.62, icdCode: 'I20.0', description: 'Possible angina variant' },
  { condition: 'Costochondritis', confidence: 0.31, icdCode: 'M94.0' },
];

const mockInteractions: DrugInteraction[] = [
  {
    drug1: 'Metformin',
    drug2: 'Cimetidine',
    severity: 'Moderate',
    description: 'Cimetidine may increase metformin plasma levels, increasing the risk of lactic acidosis.',
  },
];

const mockRiskAlerts: AIRiskAlert[] = [
  { patientId: 'p1', patientName: 'Priya Sharma', riskType: 'Cardiac Event', riskPercentage: 84, urgency: 'High' },
  { patientId: 'p3', patientName: 'Anita Patel', riskType: 'Post-Op Infection', riskPercentage: 61, urgency: 'Medium' },
  { patientId: 'p6', patientName: 'Vinod Rao', riskType: 'Diabetic Ketoacidosis', riskPercentage: 47, urgency: 'Medium' },
];

export default function DoctorDashboard() {
  const { user } = useAuthStore();
  const [selectedPatientName] = useState('Priya Sharma');

  return (
    <DashboardLayout pageTitle="Doctor Dashboard">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Good morning, Dr. {user?.fullName?.split(' ').pop() || 'Doctor'} 👋
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Tuesday, 15 April 2026 • {mockPatients.filter(p => p.urgency === 'Urgent').length} urgent cases need your attention
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Patients Today"
          value={mockPatients.length}
          subtitle="2 waiting"
          trend="up"
          trendValue="+3 from yesterday"
          icon={<Users className="w-5 h-5 text-blue-600" />}
          iconBgClass="bg-blue-50"
        />
        <StatCard
          title="Pending Reports"
          value={4}
          subtitle="Lab results"
          trend="neutral"
          trendValue="Same as usual"
          icon={<FileText className="w-5 h-5 text-amber-600" />}
          iconBgClass="bg-amber-50"
        />
        <StatCard
          title="AI Alerts"
          value={mockRiskAlerts.length}
          subtitle="Risk patients"
          trend="up"
          trendValue="1 new alert"
          icon={<Brain className="w-5 h-5 text-orange-600" />}
          iconBgClass="bg-orange-50"
          valueClass="text-orange-700"
        />
        <StatCard
          title="E-Prescriptions Sent"
          value={12}
          subtitle="Today"
          trend="up"
          trendValue="+5 this week"
          icon={<ClipboardList className="w-5 h-5 text-teal-600" />}
          iconBgClass="bg-teal-50"
        />
      </div>

      {/* Main grid: Queue + AI tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Patient Queue */}
        <PatientQueue patients={mockPatients} />

        {/* AI Panel */}
        <div className="space-y-4">
          <DiagnosisAssist diagnoses={mockDiagnoses} patientName={selectedPatientName} />
          <DrugChecker interactions={mockInteractions} checkedDrugs={['Metformin', 'Cimetidine']} />
          <VoiceNotes />
        </div>
      </div>

      {/* AI Risk Alerts */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          <h3 className="font-semibold text-gray-900">AI Risk Alerts</h3>
          <Badge variant="ai">AI Powered</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockRiskAlerts.map((alert) => (
            <div
              key={alert.patientId}
              className={`bg-white border rounded-xl p-4 shadow-card ${
                alert.urgency === 'High'
                  ? 'border-red-200'
                  : alert.urgency === 'Medium'
                  ? 'border-amber-200'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{alert.patientName}</p>
                  <p className="text-xs text-gray-500">{alert.riskType}</p>
                </div>
                <Badge variant={alert.urgency === 'High' ? 'critical' : 'warning'}>
                  {alert.urgency}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      alert.riskPercentage >= 75 ? 'bg-red-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${alert.riskPercentage}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-gray-800 w-10 text-right">
                  {alert.riskPercentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
