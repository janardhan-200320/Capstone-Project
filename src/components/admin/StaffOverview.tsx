import React from 'react';
import { StaffOverview as StaffOverviewType } from '../../types/admin.types';
import { Users, Stethoscope, Activity, Calendar, Sparkles } from 'lucide-react';

interface StaffOverviewProps {
  data: StaffOverviewType;
}

export default function StaffOverview({ data }: StaffOverviewProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
          <Users className="w-4 h-4 text-indigo-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Staff Overview</h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Doctors on duty */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Stethoscope className="w-4 h-4 text-blue-500" />
            Doctors on Duty
          </div>
          <span className="font-bold text-gray-900">{data.doctorsOnDuty}</span>
        </div>

        {/* Nurses on duty */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Activity className="w-4 h-4 text-teal-500" />
            Nurses on Duty
          </div>
          <span className="font-bold text-gray-900">{data.nursesOnDuty}</span>
        </div>

        {/* Avg consultations */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Users className="w-4 h-4 text-purple-500" />
            Avg. Consultations/Doctor
          </div>
          <span className="font-bold text-gray-900">{data.avgConsultationsPerDoctor}</span>
        </div>

        {/* Pending leave */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Calendar className="w-4 h-4 text-amber-500" />
            Pending Leave Requests
          </div>
          <span className={`font-bold ${data.pendingLeaveRequests > 5 ? 'text-red-600' : 'text-gray-900'}`}>
            {data.pendingLeaveRequests}
          </span>
        </div>

        {/* AI note */}
        <div className="mt-2 p-3 bg-orange-50 border border-orange-200 rounded-xl">
          <div className="flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <p className="text-xs font-semibold text-orange-700">AI Staffing Note</p>
          </div>
          <p className="text-xs text-orange-600 leading-relaxed">{data.aiStaffingNote}</p>
        </div>
      </div>
    </div>
  );
}
