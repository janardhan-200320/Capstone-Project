import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/shared/StatCard';
import BedMap from '../../components/nurse/BedMap';
import MedicationRounds from '../../components/nurse/MedicationRounds';
import VitalsMonitor from '../../components/nurse/VitalsMonitor';
import TaskChecklist from '../../components/nurse/TaskChecklist';
import LabTracking from '../../components/nurse/LabTracking';
import { BedDouble, Pill, AlertTriangle, Activity } from 'lucide-react';
import { Bed, MedicationSchedule, VitalsReading, LabTest, ShiftTask } from '../../types/nurse.types';

// Mock data
const mockBeds: Bed[] = [
  { id: 'b1', bedNumber: 'A-01', ward: 'General', status: 'Occupied', patientName: 'Priya Sharma', patientId: 'p1', vitalStatus: 'Alert', admittedAt: '2026-04-13T09:00:00' },
  { id: 'b2', bedNumber: 'A-02', ward: 'General', status: 'Occupied', patientName: 'Rajesh Kumar', patientId: 'p2', vitalStatus: 'Stable', admittedAt: '2026-04-14T14:00:00' },
  { id: 'b3', bedNumber: 'A-03', ward: 'General', status: 'Vacant', vitalStatus: null },
  { id: 'b4', bedNumber: 'A-04', ward: 'General', status: 'Occupied', patientName: 'Anita Patel', patientId: 'p3', vitalStatus: 'Monitor', admittedAt: '2026-04-12T11:00:00' },
  { id: 'b5', bedNumber: 'A-05', ward: 'General', status: 'Cleaning', vitalStatus: null },
  { id: 'b6', bedNumber: 'A-06', ward: 'General', status: 'Occupied', patientName: 'Suresh Mehta', patientId: 'p4', vitalStatus: 'Stable' },
  { id: 'b7', bedNumber: 'A-07', ward: 'General', status: 'Vacant', vitalStatus: null },
  { id: 'b8', bedNumber: 'A-08', ward: 'General', status: 'Reserved', vitalStatus: null },
  { id: 'b9', bedNumber: 'B-01', ward: 'ICU', status: 'Occupied', patientName: 'Dhruv Singh', patientId: 'p5', vitalStatus: 'Alert' },
  { id: 'b10', bedNumber: 'B-02', ward: 'ICU', status: 'Occupied', patientName: 'Meena Rao', patientId: 'p6', vitalStatus: 'Monitor' },
  { id: 'b11', bedNumber: 'B-03', ward: 'ICU', status: 'Vacant', vitalStatus: null },
  { id: 'b12', bedNumber: 'B-04', ward: 'ICU', status: 'Occupied', patientName: 'Kavita Nair', patientId: 'p7', vitalStatus: 'Stable' },
  { id: 'b13', bedNumber: 'C-01', ward: 'Maternity', status: 'Occupied', patientName: 'Sunita Desai', patientId: 'p8', vitalStatus: 'Stable' },
  { id: 'b14', bedNumber: 'C-02', ward: 'Maternity', status: 'Vacant', vitalStatus: null },
  { id: 'b15', bedNumber: 'C-03', ward: 'Maternity', status: 'Cleaning', vitalStatus: null },
  { id: 'b16', bedNumber: 'C-04', ward: 'Maternity', status: 'Occupied', patientName: 'Riya Gupta', patientId: 'p9', vitalStatus: 'Stable' },
];

const now = new Date();
const pastHour = new Date(now.getTime() - 60 * 60 * 1000);
const nextHour = new Date(now.getTime() + 60 * 60 * 1000);

const mockMedications: MedicationSchedule[] = [
  { id: 'm1', patientId: 'p1', patientName: 'Priya Sharma', bedNumber: 'A-01', drugName: 'Aspirin', dosage: '325mg', scheduledTime: pastHour.toISOString(), status: 'Pending' },
  { id: 'm2', patientId: 'p2', patientName: 'Rajesh Kumar', bedNumber: 'A-02', drugName: 'Metformin', dosage: '500mg', scheduledTime: now.toISOString(), status: 'Pending' },
  { id: 'm3', patientId: 'p4', patientName: 'Anita Patel', bedNumber: 'A-04', drugName: 'Pantoprazole', dosage: '40mg', scheduledTime: nextHour.toISOString(), status: 'Pending' },
  { id: 'm4', patientId: 'p5', patientName: 'Dhruv Singh', bedNumber: 'B-01', drugName: 'Heparin', dosage: '5000 IU', scheduledTime: nextHour.toISOString(), status: 'Administered' },
];

const mockVitals: VitalsReading[] = [
  { patientId: 'p1', patientName: 'Priya Sharma', bedNumber: 'A-01', timestamp: new Date().toISOString(), heartRate: 112, bloodPressureSystolic: 158, bloodPressureDiastolic: 98, spo2: 93, temperature: 38.8, isAbnormal: true },
  { patientId: 'p2', patientName: 'Rajesh Kumar', bedNumber: 'A-02', timestamp: new Date().toISOString(), heartRate: 72, bloodPressureSystolic: 120, bloodPressureDiastolic: 80, spo2: 98, temperature: 36.8, isAbnormal: false },
  { patientId: 'p5', patientName: 'Dhruv Singh', bedNumber: 'B-01', timestamp: new Date().toISOString(), heartRate: 98, bloodPressureSystolic: 90, bloodPressureDiastolic: 60, spo2: 91, temperature: 39.2, isAbnormal: true },
  { patientId: 'p6', patientName: 'Meena Rao', bedNumber: 'B-02', timestamp: new Date().toISOString(), heartRate: 76, bloodPressureSystolic: 135, bloodPressureDiastolic: 88, spo2: 96, temperature: 37.2, isAbnormal: false },
];

const mockTasks: ShiftTask[] = [
  { id: 't1', description: 'Complete morning vitals round — ICU ward', priority: 'High', status: 'Completed' },
  { id: 't2', description: 'Administer 8:00 AM medication round', priority: 'High', status: 'Pending', dueTime: '08:00 AM' },
  { id: 't3', description: 'Change dressing for Bed A-04', priority: 'Medium', status: 'Pending', dueTime: '10:00 AM' },
  { id: 't4', description: 'Collect lab samples for Bed B-01', priority: 'High', status: 'Completed' },
  { id: 't5', description: 'Update shift handover notes', priority: 'Medium', status: 'Pending', dueTime: '02:00 PM' },
  { id: 't6', description: 'Restock supplies in ICU storage', priority: 'Low', status: 'Pending' },
];

const mockLabTests: LabTest[] = [
  { id: 'l1', patientId: 'p1', patientName: 'Priya Sharma', testName: 'D-Dimer', orderedAt: new Date().toISOString(), status: 'Critical', result: 'Elevated — 4.8 mg/L FEU' },
  { id: 'l2', patientId: 'p5', patientName: 'Dhruv Singh', testName: 'ABG Analysis', orderedAt: new Date().toISOString(), status: 'In Progress' },
  { id: 'l3', patientId: 'p2', patientName: 'Rajesh Kumar', testName: 'HbA1c', orderedAt: new Date(Date.now() - 3600000).toISOString(), status: 'Completed', result: '7.2%' },
  { id: 'l4', patientId: 'p6', patientName: 'Meena Rao', testName: 'CBC', orderedAt: new Date(Date.now() - 7200000).toISOString(), status: 'Pending' },
];

const handleMarkMedGiven = async (id: string) => {
  await new Promise((r) => setTimeout(r, 800));
};

export default function NurseDashboard() {
  const occupied = mockBeds.filter((b) => b.status === 'Occupied').length;
  const vitalsAlerts = mockVitals.filter((v) => v.isAbnormal).length;
  const medsDue = mockMedications.filter((m) => m.status === 'Pending').length;

  return (
    <DashboardLayout pageTitle="Nurse Dashboard">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Beds"
          value={mockBeds.length}
          subtitle={`${mockBeds.filter(b => b.status === 'Vacant').length} vacant`}
          icon={<BedDouble className="w-5 h-5 text-blue-600" />}
          iconBgClass="bg-blue-50"
        />
        <StatCard
          title="Occupied"
          value={occupied}
          subtitle={`${Math.round(occupied / mockBeds.length * 100)}% occupancy`}
          trend="up"
          trendValue="+2 from 6am"
          icon={<BedDouble className="w-5 h-5 text-teal-600" />}
          iconBgClass="bg-teal-50"
        />
        <StatCard
          title="Medications Due"
          value={medsDue}
          subtitle="Next 1 hour"
          trend={medsDue > 3 ? 'up' : 'neutral'}
          icon={<Pill className="w-5 h-5 text-amber-600" />}
          iconBgClass="bg-amber-50"
          valueClass={medsDue > 3 ? 'text-amber-700' : undefined}
        />
        <StatCard
          title="Vitals Alerts"
          value={vitalsAlerts}
          subtitle="Abnormal readings"
          icon={<AlertTriangle className="w-5 h-5 text-red-600" />}
          iconBgClass="bg-red-50"
          valueClass={vitalsAlerts > 0 ? 'text-red-700' : undefined}
        />
      </div>

      {/* Bed Map - full width */}
      <div className="mb-6">
        <BedMap beds={mockBeds} />
      </div>

      {/* Medication rounds + Vitals monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <MedicationRounds medications={mockMedications} onMarkGiven={handleMarkMedGiven} />
        <VitalsMonitor vitals={mockVitals} />
      </div>

      {/* Task checklist + Lab tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskChecklist tasks={mockTasks} />
        <LabTracking tests={mockLabTests} />
      </div>
    </DashboardLayout>
  );
}
