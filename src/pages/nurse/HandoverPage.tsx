import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeftRight, CheckCircle, Loader2 } from 'lucide-react';

const HandoverSchema = z.object({
  shiftType: z.enum(['Morning', 'Afternoon', 'Night']),
  notes: z.string().min(20, 'Please provide at least 20 characters of notes'),
  pendingTasks: z.string().optional(),
  criticalPatients: z.string().optional(),
});

type HandoverForm = z.infer<typeof HandoverSchema>;

export default function HandoverPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HandoverForm>({
    resolver: zodResolver(HandoverSchema),
    defaultValues: { shiftType: 'Afternoon' },
  });

  const onSubmit = async (data: HandoverForm) => {
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
  };

  return (
    <DashboardLayout pageTitle="Shift Handover">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <ArrowLeftRight className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Shift Handover Notes</h2>
            <p className="text-sm text-gray-500">Document shift summary for incoming staff</p>
          </div>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-bold text-green-800 text-lg mb-1">Handover Submitted!</h3>
            <p className="text-sm text-green-600">The incoming shift team has been notified.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-gray-200 rounded-xl p-6 shadow-card space-y-5">
            {/* Shift type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shift Type</label>
              <div className="grid grid-cols-3 gap-3">
                {(['Morning', 'Afternoon', 'Night'] as const).map((s) => (
                  <label key={s} className="relative">
                    <input type="radio" value={s} {...register('shiftType')} className="sr-only peer" />
                    <div className="peer-checked:bg-purple-50 peer-checked:border-purple-400 peer-checked:text-purple-700 border-2 border-gray-200 rounded-xl p-3 text-center text-sm font-medium text-gray-600 cursor-pointer hover:border-gray-300 transition-all">
                      {s === 'Morning' ? '🌅' : s === 'Afternoon' ? '☀️' : '🌙'} {s}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Handover notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Handover Notes <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register('notes')}
                rows={5}
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${
                  errors.notes ? 'border-red-400 bg-red-50' : 'border-gray-200'
                }`}
                placeholder="Describe the current status of all patients, any incidents, critical observations..."
              />
              {errors.notes && (
                <p className="text-xs text-red-600 mt-1">{errors.notes.message}</p>
              )}
            </div>

            {/* Critical patients */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Critical Patients</label>
              <textarea
                {...register('criticalPatients')}
                rows={3}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="List patients requiring immediate attention, e.g. Bed A-01 — Priya Sharma — SpO2 critical at 91%..."
              />
            </div>

            {/* Pending tasks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pending Tasks for Next Shift</label>
              <textarea
                {...register('pendingTasks')}
                rows={3}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Tasks that need to be completed, e.g. 2 PM meds round for Ward B pending..."
              />
            </div>

            <button
              id="handover-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting Handover...
                </>
              ) : (
                'Submit Handover Notes'
              )}
            </button>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
