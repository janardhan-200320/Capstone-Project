import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { PatientQueueItem } from '../../types/doctor.types';
import Badge from '../shared/Badge';
import LoadingSpinner from '../shared/LoadingSpinner';

interface PatientQueueProps {
  patients: PatientQueueItem[];
  isLoading?: boolean;
}

const urgencyToVariant: Record<string, 'critical' | 'warning' | 'info'> = {
  Urgent: 'critical',
  Monitor: 'warning',
  Routine: 'info',
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const urgencyBgColors: Record<string, string> = {
  Urgent: 'bg-red-500',
  Monitor: 'bg-amber-500',
  Routine: 'bg-blue-500',
};

export default function PatientQueue({ patients, isLoading }: PatientQueueProps) {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-center h-48">
        <LoadingSpinner size="md" label="Loading patients..." />
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="font-semibold text-gray-900">Today's Patients</h2>
          <p className="text-xs text-gray-500 mt-0.5">{patients.length} in queue</p>
        </div>
        <Badge variant="info" dot>{patients.filter(p => p.urgency === 'Urgent').length} urgent</Badge>
      </div>

      <div className="divide-y divide-gray-50">
        {patients.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">
            No patients in queue today
          </div>
        ) : (
          patients.map((patient) => (
            <div
              key={patient.id}
              onClick={() => navigate(`/doctor/consultation/${patient.patientId}`)}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 cursor-pointer transition-colors group"
            >
              {/* Avatar */}
              <div className={clsx(
                'w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0',
                urgencyBgColors[patient.urgency]
              )}>
                {getInitials(patient.patientName)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">{patient.patientName}</p>
                <p className="text-xs text-gray-500">
                  {patient.age}y • {patient.gender} • {patient.reason}
                </p>
              </div>

              {/* Time & badge */}
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <Badge variant={urgencyToVariant[patient.urgency] || 'info'}>{patient.urgency}</Badge>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{patient.appointmentTime}</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
