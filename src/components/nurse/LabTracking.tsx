import React from 'react';
import { LabTest } from '../../types/nurse.types';
import Badge from '../shared/Badge';
import { FlaskConical } from 'lucide-react';
import { formatDateTime } from '../../utils/formatDate';
import { clsx } from 'clsx';

interface LabTrackingProps {
  tests: LabTest[];
}

const statusVariant: Record<string, 'critical' | 'warning' | 'stable' | 'info'> = {
  Critical: 'critical',
  'In Progress': 'warning',
  Completed: 'stable',
  Pending: 'info',
};

export default function LabTracking({ tests }: LabTrackingProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <FlaskConical className="w-5 h-5 text-teal-500" />
        <div>
          <h2 className="font-semibold text-gray-900">Lab Test Tracker</h2>
          <p className="text-xs text-gray-500">{tests.length} tests tracked</p>
        </div>
      </div>

      <div className="divide-y divide-gray-50 max-h-64 overflow-y-auto custom-scrollbar">
        {tests.map((test) => (
          <div
            key={test.id}
            className={clsx('px-5 py-3 flex items-center gap-3', test.status === 'Critical' ? 'bg-red-50' : '')}
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{test.testName}</p>
              <p className="text-xs text-gray-500">
                {test.patientName} • {formatDateTime(test.orderedAt)}
              </p>
              {test.result && (
                <p className="text-xs text-red-600 font-medium mt-0.5">Result: {test.result}</p>
              )}
            </div>
            <Badge variant={statusVariant[test.status]}>{test.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
