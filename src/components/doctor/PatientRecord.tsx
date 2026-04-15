import React from 'react';
import { Patient } from '../../types/patient.types';
import { formatDate } from '../../utils/formatDate';
import Badge from '../shared/Badge';
import { User, Heart, Pill, FlaskConical, AlertTriangle } from 'lucide-react';

interface PatientRecordProps {
  patient: Patient;
}

export default function PatientRecord({ patient }: PatientRecordProps) {
  return (
    <div className="space-y-4">
      {/* Demographics */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
            {patient.fullName.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{patient.fullName}</h3>
            <p className="text-sm text-gray-500">
              {patient.gender} •{' '}
              {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()} years •{' '}
              {patient.bloodGroup}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-gray-400">Phone</p>
            <p className="font-medium text-gray-800">{patient.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Insurance ID</p>
            <p className="font-medium text-gray-800">{patient.insuranceId || '—'}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs text-gray-400">Emergency Contact</p>
            <p className="font-medium text-gray-800">
              {patient.emergencyContactName} — {patient.emergencyContactPhone}
            </p>
          </div>
        </div>
      </div>

      {/* Allergies */}
      {patient.allergies.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <p className="text-sm font-semibold text-red-700">Known Allergies</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {patient.allergies.map((a) => (
              <Badge key={a} variant="critical">{a}</Badge>
            ))}
          </div>
        </div>
      )}

      {/* Current Medications */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Pill className="w-4 h-4 text-blue-600" />
          <p className="text-sm font-semibold text-gray-900">Current Medications</p>
        </div>
        {patient.prescriptions.filter(p => p.status === 'Active').length === 0 ? (
          <p className="text-xs text-gray-400">No active prescriptions</p>
        ) : (
          <div className="space-y-2">
            {patient.prescriptions
              .filter((p) => p.status === 'Active')
              .flatMap((p) => p.drugs)
              .map((drug, i) => (
                <div key={i} className="flex items-center justify-between">
                  <p className="text-sm text-gray-800">{drug.drugName} — {drug.dosage}</p>
                  <p className="text-xs text-gray-500">{drug.frequency}</p>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Medical History */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <FlaskConical className="w-4 h-4 text-teal-600" />
          <p className="text-sm font-semibold text-gray-900">Medical History</p>
        </div>
        {patient.medicalHistory.length === 0 ? (
          <p className="text-xs text-gray-400">No history on record</p>
        ) : (
          <div className="space-y-2">
            {patient.medicalHistory.slice(0, 3).map((record) => (
              <div key={record.id} className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-800">{record.diagnosis}</p>
                  <p className="text-xs text-gray-500">{record.doctorName} • {record.department}</p>
                </div>
                <p className="text-xs text-gray-400 flex-shrink-0">{formatDate(record.date)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
