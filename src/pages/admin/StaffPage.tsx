import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StaffOverview from '../../components/admin/StaffOverview';
import DataTable from '../../components/shared/DataTable';
import Badge from '../../components/shared/Badge';
import { Users } from 'lucide-react';

interface StaffMember {
  id: string;
  fullName: string;
  role: string;
  department: string;
  shift: string;
  status: string;
}

const staffData: StaffMember[] = [
  { id: 's1', fullName: 'Dr. Arjun Mehta', role: 'Doctor', department: 'Cardiology', shift: 'Morning', status: 'On Duty' },
  { id: 's2', fullName: 'Dr. Priya Rao', role: 'Doctor', department: 'Neurology', shift: 'Afternoon', status: 'On Duty' },
  { id: 's3', fullName: 'Nurse Sunita Desai', role: 'Nurse', department: 'ICU', shift: 'Morning', status: 'On Duty' },
  { id: 's4', fullName: 'Dr. Rahul Kumar', role: 'Doctor', department: 'Orthopaedics', shift: 'Night', status: 'On Leave' },
  { id: 's5', fullName: 'Nurse Kavita Nair', role: 'Nurse', department: 'General Ward', shift: 'Afternoon', status: 'On Duty' },
  { id: 's6', fullName: 'Dr. Meena Singh', role: 'Doctor', department: 'Paediatrics', shift: 'Morning', status: 'On Duty' },
];

const overview = {
  doctorsOnDuty: 18,
  nursesOnDuty: 42,
  avgConsultationsPerDoctor: 14,
  pendingLeaveRequests: 7,
  aiStaffingNote: 'Consider adding 2 more doctors to general medicine for the coming weekend peak.',
};

export default function StaffPage() {
  return (
    <DashboardLayout pageTitle="Staff Management">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-indigo-100 rounded-xl flex items-center justify-center">
          <Users className="w-5 h-5 text-indigo-600" />
        </div>
        <h2 className="text-lg font-bold text-gray-900">Staff Management</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DataTable
            columns={[
              { key: 'fullName', header: 'Name', sortable: true },
              { key: 'role', header: 'Role' },
              { key: 'department', header: 'Department', sortable: true },
              { key: 'shift', header: 'Shift' },
              { key: 'status', header: 'Status', render: (row) => (
                <Badge variant={row.status === 'On Duty' ? 'stable' : 'warning'}>{row.status}</Badge>
              )},
            ]}
            data={staffData}
            searchable
            searchPlaceholder="Search staff..."
          />
        </div>
        <StaffOverview data={overview} />
      </div>
    </DashboardLayout>
  );
}
