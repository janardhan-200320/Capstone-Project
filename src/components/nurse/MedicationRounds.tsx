import React, { useState } from 'react';
import { clsx } from 'clsx';
import { MedicationSchedule } from '../../types/nurse.types';
import { Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { formatTime } from '../../utils/formatDate';
import Badge from '../shared/Badge';

interface MedicationRoundsProps {
  medications: MedicationSchedule[];
  onMarkGiven: (id: string) => Promise<void>;
}

export default function MedicationRounds({ medications, onMarkGiven }: MedicationRoundsProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [givenIds, setGivenIds] = useState<Set<string>>(new Set());

  const now = new Date();
  const sorted = [...medications].sort(
    (a, b) => new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime()
  );

  const handleMarkGiven = async (id: string) => {
    setLoadingId(id);
    try {
      await onMarkGiven(id);
      setGivenIds((prev) => new Set([...prev, id]));
    } finally {
      setLoadingId(null);
    }
  };

  const isOverdue = (scheduledTime: string) => new Date(scheduledTime) < now;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="font-semibold text-gray-900">Medication Rounds</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {medications.filter((m) => m.status === 'Pending').length} pending
          </p>
        </div>
        <Badge variant="warning" dot>
          {medications.filter((m) => m.status === 'Pending' && isOverdue(m.scheduledTime)).length} overdue
        </Badge>
      </div>

      <div className="divide-y divide-gray-50 max-h-96 overflow-y-auto custom-scrollbar">
        {sorted.length === 0 ? (
          <div className="py-10 text-center text-gray-400 text-sm">
            No medication rounds scheduled
          </div>
        ) : (
          sorted.map((med) => {
            const overdue = med.status === 'Pending' && isOverdue(med.scheduledTime);
            const isGiven = givenIds.has(med.id) || med.status === 'Administered';
            const isMissed = med.status === 'Missed';

            return (
              <div
                key={med.id}
                className={clsx(
                  'flex items-center gap-4 px-5 py-3.5',
                  overdue && !isGiven ? 'bg-red-50' : ''
                )}
              >
                <div className="flex-shrink-0">
                  {isGiven ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : isMissed ? (
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  ) : (
                    <Clock className={clsx('w-5 h-5', overdue ? 'text-red-500' : 'text-gray-400')} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900">{med.drugName}</p>
                    <span className="text-xs text-gray-400">•</span>
                    <p className="text-xs text-gray-500">{med.dosage}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {med.patientName} • Bed {med.bedNumber}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <p className={clsx('text-xs font-medium', overdue && !isGiven ? 'text-red-600' : 'text-gray-600')}>
                    {formatTime(med.scheduledTime)}
                  </p>
                  {isGiven ? (
                    <Badge variant="stable">Given ✓</Badge>
                  ) : isMissed ? (
                    <Badge variant="critical">Missed</Badge>
                  ) : (
                    <button
                      id={`med-given-${med.id}`}
                      onClick={() => handleMarkGiven(med.id)}
                      disabled={!!loadingId}
                      className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1"
                    >
                      {loadingId === med.id ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        'Mark given'
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
