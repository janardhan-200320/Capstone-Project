import React, { useState } from 'react';
import { clsx } from 'clsx';
import { Bed } from '../../types/nurse.types';
import { BedDouble, X, User, Clock } from 'lucide-react';
import Badge from '../shared/Badge';
import { formatDate } from '../../utils/formatDate';

interface BedMapProps {
  beds: Bed[];
  isLoading?: boolean;
}

function getBedColor(bed: Bed): string {
  if (bed.status === 'Vacant') return 'bg-gray-50 border-gray-200 hover:bg-gray-100';
  if (bed.status === 'Cleaning') return 'bg-gray-100 border-gray-300';
  if (bed.status === 'Reserved') return 'bg-blue-50 border-blue-200';
  if (bed.vitalStatus === 'Alert') return 'bg-red-50 border-red-300 ring-2 ring-red-300';
  if (bed.vitalStatus === 'Monitor') return 'bg-amber-50 border-amber-300';
  return 'bg-green-50 border-green-300';
}

function getBedTextColor(bed: Bed): string {
  if (bed.status === 'Vacant' || bed.status === 'Cleaning') return 'text-gray-500';
  if (bed.vitalStatus === 'Alert') return 'text-red-700';
  if (bed.vitalStatus === 'Monitor') return 'text-amber-700';
  return 'text-green-700';
}

function getStatusBadgeVariant(bed: Bed): 'critical' | 'warning' | 'stable' | 'info' | 'default' {
  if (bed.vitalStatus === 'Alert') return 'critical';
  if (bed.vitalStatus === 'Monitor') return 'warning';
  if (bed.status === 'Occupied' && bed.vitalStatus === 'Stable') return 'stable';
  if (bed.status === 'Reserved') return 'info';
  return 'default';
}

export default function BedMap({ beds, isLoading }: BedMapProps) {
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);

  const occupied = beds.filter((b) => b.status === 'Occupied').length;
  const vacant = beds.filter((b) => b.status === 'Vacant').length;
  const alert = beds.filter((b) => b.vitalStatus === 'Alert').length;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="font-semibold text-gray-900">Live Bed Map</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {occupied}/{beds.length} occupied • {alert} alerts
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-red-300 border border-red-400" />
            Alert
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-300 border border-amber-400" />
            Monitor
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-green-300 border border-green-400" />
            Stable
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-gray-200 border border-gray-300" />
            Vacant
          </span>
        </div>
      </div>

      {/* Bed grid */}
      <div className="p-5 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
        {beds.map((bed) => (
          <button
            key={bed.id}
            onClick={() => setSelectedBed(bed)}
            className={clsx(
              'relative aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-2 transition-all hover:scale-105 cursor-pointer',
              getBedColor(bed)
            )}
          >
            <BedDouble className={clsx('w-5 h-5 mb-0.5', getBedTextColor(bed))} />
            <span className={clsx('text-xs font-bold', getBedTextColor(bed))}>{bed.bedNumber}</span>
            {bed.vitalStatus === 'Alert' && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {/* Slide-over panel */}
      {selectedBed && (
        <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setSelectedBed(null)}>
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Bed {selectedBed.bedNumber}</h3>
              <button onClick={() => setSelectedBed(null)} className="p-1.5 rounded-lg hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Status</span>
                <Badge variant={getStatusBadgeVariant(selectedBed)}>
                  {selectedBed.vitalStatus || selectedBed.status}
                </Badge>
              </div>

              {selectedBed.patientName ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{selectedBed.patientName}</p>
                      <p className="text-xs text-gray-500">Ward: {selectedBed.ward}</p>
                    </div>
                  </div>

                  {selectedBed.admittedAt && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      Admitted: {formatDate(selectedBed.admittedAt)}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <BedDouble className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">{selectedBed.status}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
