import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/shared/StatCard';
import Badge from '../../components/shared/Badge';
import { Calendar, FileText, CreditCard, Heart, ArrowRight, Clock } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Appointment } from '../../types/patient.types';
import { ROUTES } from '../../constants/routes';
import { formatDate, formatTimeSlot } from '../../utils/formatDate';
import { formatCurrency } from '../../utils/formatCurrency';

const upcomingAppointments: Appointment[] = [
  {
    id: 'a1',
    patientId: 'me',
    doctorId: 'd1',
    doctorName: 'Dr. Arjun Mehta',
    department: 'Cardiology',
    date: '2026-04-18',
    timeSlot: '10:30',
    status: 'Scheduled',
    reason: 'Follow-up for hypertension',
  },
  {
    id: 'a2',
    patientId: 'me',
    doctorId: 'd2',
    doctorName: 'Dr. Priya Rao',
    department: 'Neurology',
    date: '2026-04-25',
    timeSlot: '09:00',
    status: 'Scheduled',
    reason: 'Migraine follow-up',
  },
];

const statusVariant: Record<string, 'stable' | 'warning' | 'critical' | 'info'> = {
  Scheduled: 'info',
  Completed: 'stable',
  Cancelled: 'critical',
  'No-show': 'warning',
};

export default function PatientDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <DashboardLayout pageTitle="My Health Portal">
      {/* Welcome */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Welcome back, {user?.fullName?.split(' ')[0] || 'Patient'} 👋
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Here's a summary of your health at a glance.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Upcoming Appointments"
          value={upcomingAppointments.length}
          subtitle="Next: Apr 18"
          icon={<Calendar className="w-5 h-5 text-blue-600" />}
          iconBgClass="bg-blue-50"
        />
        <StatCard
          title="Active Prescriptions"
          value={2}
          subtitle="2 medications"
          icon={<Heart className="w-5 h-5 text-red-500" />}
          iconBgClass="bg-red-50"
        />
        <StatCard
          title="Medical Records"
          value={8}
          subtitle="Total visits"
          icon={<FileText className="w-5 h-5 text-teal-600" />}
          iconBgClass="bg-teal-50"
        />
        <StatCard
          title="Outstanding Balance"
          value={formatCurrency(3500)}
          subtitle="Apr invoice"
          trend="neutral"
          icon={<CreditCard className="w-5 h-5 text-amber-600" />}
          iconBgClass="bg-amber-50"
          valueClass="text-amber-700"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Upcoming Appointments</h3>
            <button
              onClick={() => navigate(ROUTES.PATIENT_BOOK_APPOINTMENT)}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              Book New <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {upcomingAppointments.map((appt) => (
              <div key={appt.id} className="px-5 py-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{appt.doctorName}</p>
                    <p className="text-sm text-gray-500">{appt.department}</p>
                    <p className="text-xs text-gray-400 mt-1">{appt.reason}</p>
                  </div>
                  <Badge variant={statusVariant[appt.status]}>{appt.status}</Badge>
                </div>
                <div className="flex items-center gap-1.5 mt-2.5 text-xs text-blue-600 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDate(appt.date)} at {formatTimeSlot(appt.timeSlot)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl p-5 text-white">
            <h3 className="font-bold text-lg mb-1">AI Symptom Checker</h3>
            <p className="text-blue-100 text-sm mb-4">
              Describe your symptoms and get AI-powered health insights before your visit.
            </p>
            <button className="bg-white text-blue-700 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-blue-50 transition-colors">
              Check Symptoms
            </button>
          </div>

          {[
            { label: 'View Medical Records', icon: '📋', href: ROUTES.PATIENT_RECORDS, desc: '8 records available' },
            { label: 'Pay Outstanding Bills', icon: '💳', href: ROUTES.PATIENT_BILLS, desc: '₹3,500 pending' },
            { label: 'Book Appointment', icon: '📅', href: ROUTES.PATIENT_BOOK_APPOINTMENT, desc: 'Schedule a new visit' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.href)}
              className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-card hover:shadow-card-hover hover:border-blue-200 transition-all text-left"
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
            </button>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
