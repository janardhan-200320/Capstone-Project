import React from 'react';
import { clsx } from 'clsx';
import { VitalsReading } from '../../types/nurse.types';
import { Heart, Activity, Thermometer, Wind } from 'lucide-react';
import { formatTime } from '../../utils/formatDate';

interface VitalsMonitorProps {
  vitals: VitalsReading[];
  isLoading?: boolean;
}

function VitalCell({
  label,
  value,
  unit,
  isAbnormal,
  icon,
}: {
  label: string;
  value: string | number;
  unit: string;
  isAbnormal?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div className={clsx('text-center', isAbnormal ? 'text-red-700' : 'text-gray-700')}>
      <div className="flex items-center justify-center gap-1 mb-0.5">
        {icon}
        <span className={clsx('text-sm font-bold', isAbnormal ? 'text-red-700' : 'text-gray-900')}>
          {value}
        </span>
        <span className={clsx('text-xs', isAbnormal ? 'text-red-500' : 'text-gray-400')}>{unit}</span>
      </div>
      <p className="text-[10px] text-gray-400 uppercase tracking-wide">{label}</p>
    </div>
  );
}

function isHeartRateAbnormal(hr: number) {
  return hr < 60 || hr > 100;
}
function isSpo2Abnormal(spo2: number) {
  return spo2 < 95;
}
function isTempAbnormal(temp: number) {
  return temp < 36 || temp > 38.5;
}
function isBpAbnormal(systolic: number, diastolic: number) {
  return systolic > 140 || systolic < 90 || diastolic > 90;
}

export default function VitalsMonitor({ vitals, isLoading }: VitalsMonitorProps) {
  if (isLoading) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
        Loading vitals...
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <Activity className="w-5 h-5 text-red-500" />
        <div>
          <h2 className="font-semibold text-gray-900">Vitals Monitor</h2>
          <p className="text-xs text-gray-500">
            {vitals.filter((v) => v.isAbnormal).length} patients with abnormal vitals
          </p>
        </div>
        <div className="ml-auto w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      </div>

      <div className="divide-y divide-gray-50 max-h-96 overflow-y-auto custom-scrollbar">
        {vitals.length === 0 ? (
          <div className="py-10 text-center text-gray-400 text-sm">No vitals data available</div>
        ) : (
          vitals.map((v) => (
            <div
              key={v.patientId}
              className={clsx(
                'px-5 py-3.5',
                v.isAbnormal ? 'bg-red-50/50' : ''
              )}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <p className="text-sm font-medium text-gray-900">{v.patientName}</p>
                  <p className="text-xs text-gray-400">Bed {v.bedNumber} • {formatTime(v.timestamp)}</p>
                </div>
                {v.isAbnormal && (
                  <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full animate-pulse">
                    ⚠️ Abnormal
                  </span>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2">
                <VitalCell
                  label="SpO₂"
                  value={v.spo2}
                  unit="%"
                  isAbnormal={isSpo2Abnormal(v.spo2)}
                  icon={<Wind className="w-3 h-3" />}
                />
                <VitalCell
                  label="BP"
                  value={`${v.bloodPressureSystolic}/${v.bloodPressureDiastolic}`}
                  unit="mmHg"
                  isAbnormal={isBpAbnormal(v.bloodPressureSystolic, v.bloodPressureDiastolic)}
                />
                <VitalCell
                  label="HR"
                  value={v.heartRate}
                  unit="bpm"
                  isAbnormal={isHeartRateAbnormal(v.heartRate)}
                  icon={<Heart className="w-3 h-3" />}
                />
                <VitalCell
                  label="Temp"
                  value={v.temperature}
                  unit="°C"
                  isAbnormal={isTempAbnormal(v.temperature)}
                  icon={<Thermometer className="w-3 h-3" />}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
