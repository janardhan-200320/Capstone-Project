import React from 'react';
import { AlertTriangle, ShieldCheck, Pill } from 'lucide-react';
import { DrugInteraction } from '../../types/doctor.types';
import Badge from '../shared/Badge';

interface DrugCheckerProps {
  interactions: DrugInteraction[];
  isLoading?: boolean;
  checkedDrugs?: string[];
}

const severityVariant: Record<string, 'critical' | 'warning' | 'stable'> = {
  Major: 'critical',
  Moderate: 'warning',
  Minor: 'stable',
};

export default function DrugChecker({ interactions, isLoading, checkedDrugs }: DrugCheckerProps) {
  const hasMajor = interactions.some((i) => i.severity === 'Major');

  return (
    <div className={`bg-white border rounded-xl shadow-card ${hasMajor ? 'border-red-200' : 'border-gray-200'}`}>
      <div className={`flex items-center gap-2.5 px-5 py-4 border-b ${hasMajor ? 'border-red-100 bg-red-50' : 'border-gray-100'} rounded-t-xl`}>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${hasMajor ? 'bg-red-100' : 'bg-gray-100'}`}>
          <Pill className={`w-4 h-4 ${hasMajor ? 'text-red-600' : 'text-gray-500'}`} />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Drug Interaction Checker</h3>
          {checkedDrugs && checkedDrugs.length > 0 && (
            <p className="text-xs text-gray-500">Checking: {checkedDrugs.join(', ')}</p>
          )}
        </div>
        {hasMajor && (
          <Badge variant="critical" className="ml-auto">
            <AlertTriangle className="w-3 h-3" />
            Major Interaction
          </Badge>
        )}
      </div>

      <div className="p-5">
        {isLoading ? (
          <p className="text-sm text-gray-400 text-center py-4">Checking interactions...</p>
        ) : interactions.length === 0 ? (
          <div className="flex items-center gap-3 py-3">
            <ShieldCheck className="w-8 h-8 text-green-500" />
            <div>
              <p className="text-sm font-medium text-green-700">No interactions found</p>
              <p className="text-xs text-gray-500">The selected drugs appear to be safe to combine</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {interactions.map((interaction, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg border ${
                  interaction.severity === 'Major'
                    ? 'bg-red-50 border-red-200'
                    : interaction.severity === 'Moderate'
                    ? 'bg-amber-50 border-amber-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900">
                    {interaction.drug1} ↔ {interaction.drug2}
                  </p>
                  <Badge variant={severityVariant[interaction.severity]}>{interaction.severity}</Badge>
                </div>
                <p className="text-xs text-gray-600">{interaction.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
