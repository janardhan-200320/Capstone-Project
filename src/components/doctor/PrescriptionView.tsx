import React from 'react';
import { Prescription } from '../../types/patient.types';
import { formatDate } from '../../utils/formatDate';
import Badge from '../shared/Badge';
import { FileText, Pill } from 'lucide-react';

interface PrescriptionViewProps {
  prescriptions: Prescription[];
}

const statusVariant: Record<string, 'stable' | 'info' | 'warning'> = {
  Active: 'stable',
  Completed: 'info',
  Cancelled: 'warning',
};

export default function PrescriptionView({ prescriptions }: PrescriptionViewProps) {
  if (prescriptions.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <FileText className="w-8 h-8 mx-auto mb-2" />
        <p className="text-sm">No prescriptions found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {prescriptions.map((rx) => (
        <div key={rx.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="font-semibold text-gray-900">Prescription #{rx.id.slice(-6).toUpperCase()}</p>
              <p className="text-sm text-gray-500">
                Dr. {rx.doctorName} • {formatDate(rx.date)}
              </p>
            </div>
            <Badge variant={statusVariant[rx.status] || 'info'}>{rx.status}</Badge>
          </div>

          <div className="space-y-2">
            {rx.drugs.map((drug, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Pill className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{drug.drugName}</p>
                  <p className="text-xs text-gray-500">
                    {drug.dosage} • {drug.frequency} • {drug.durationDays} days
                  </p>
                  {drug.instructions && (
                    <p className="text-xs text-gray-400 mt-0.5">Note: {drug.instructions}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {rx.notes && (
            <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">
              Notes: {rx.notes}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
