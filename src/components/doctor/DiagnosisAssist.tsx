import React from 'react';
import { Brain, Sparkles } from 'lucide-react';
import { AIdiagnosis } from '../../types/doctor.types';
import LoadingSpinner from '../shared/LoadingSpinner';
import Badge from '../shared/Badge';

interface DiagnosisAssistProps {
  diagnoses: AIdiagnosis[];
  isLoading?: boolean;
  patientName?: string;
}

function ConfidenceBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(value * 100);
  const colorClass =
    pct >= 75 ? 'bg-red-500' : pct >= 50 ? 'bg-amber-500' : 'bg-blue-500';

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        <span className="text-sm font-bold text-gray-900">{pct}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function DiagnosisAssist({ diagnoses, isLoading, patientName }: DiagnosisAssistProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
          <Brain className="w-4 h-4 text-orange-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">AI Diagnosis Assist</h3>
          {patientName && (
            <p className="text-xs text-gray-500">for {patientName}</p>
          )}
        </div>
        <Badge variant="ai" className="ml-auto">
          <Sparkles className="w-3 h-3" />
          AI
        </Badge>
      </div>

      <div className="p-5">
        {isLoading ? (
          <LoadingSpinner size="md" label="Analysing symptoms..." />
        ) : diagnoses.length === 0 ? (
          <div className="text-center py-6">
            <Brain className="w-8 h-8 text-gray-200 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Select a patient to see AI diagnosis suggestions</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-gray-500 mb-3">Top differential diagnoses:</p>
            {diagnoses.slice(0, 3).map((dx, i) => (
              <div key={dx.icdCode} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 flex-shrink-0">
                    {i + 1}
                  </span>
                  <ConfidenceBar value={dx.confidence} label={dx.condition} />
                </div>
                <p className="text-xs text-gray-400 ml-7">ICD: {dx.icdCode}</p>
                {dx.description && (
                  <p className="text-xs text-gray-500 ml-7">{dx.description}</p>
                )}
              </div>
            ))}
            <p className="text-[10px] text-gray-400 mt-4 border-t border-gray-50 pt-3">
              ⚠️ AI suggestions are for clinical decision support only. Always apply clinical judgement.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
