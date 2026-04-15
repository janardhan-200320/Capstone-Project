import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2, Loader2, ClipboardList } from 'lucide-react';
import { DrugEntry } from '../../types/patient.types';

const DrugSchema = z.object({
  drugName: z.string().min(2, 'Drug name must be at least 2 characters'),
  dosage: z.string().min(1, 'Dosage is required'),
  frequency: z.enum(['Once daily', 'Twice daily', 'Three times daily', 'As needed'] as const),
  durationDays: z
    .number({ error: 'Required' })
    .min(1, 'Min 1 day')
    .max(365, 'Max 365 days'),
  instructions: z.string().optional(),
});

const PrescriptionSchema = z.object({
  drugs: z.array(DrugSchema).min(1, 'Add at least one drug'),
  notes: z.string().optional(),
});

type PrescriptionForm = z.infer<typeof PrescriptionSchema>;

interface EPrescriptionProps {
  patientId: string;
  patientName: string;
  onSave: (drugs: DrugEntry[], notes: string) => Promise<void>;
  isSaving?: boolean;
}

export default function EPrescription({ patientId, patientName, onSave, isSaving }: EPrescriptionProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PrescriptionForm>({
    resolver: zodResolver(PrescriptionSchema),
    defaultValues: {
      drugs: [{ drugName: '', dosage: '', frequency: 'Once daily', durationDays: 7 }],
      notes: '',
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'drugs' });

  const onSubmit = async (data: PrescriptionForm) => {
    await onSave(data.drugs as DrugEntry[], data.notes || '');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <ClipboardList className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">E-Prescription</h3>
          <p className="text-xs text-gray-500">For: {patientName}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">Drug #{index + 1}</p>
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Drug Name *</label>
                <input
                  {...register(`drugs.${index}.drugName`)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  placeholder="e.g. Amoxicillin"
                />
                {errors.drugs?.[index]?.drugName && (
                  <p className="text-xs text-red-600 mt-0.5">{errors.drugs[index]?.drugName?.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Dosage *</label>
                <input
                  {...register(`drugs.${index}.dosage`)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  placeholder="e.g. 500mg"
                />
                {errors.drugs?.[index]?.dosage && (
                  <p className="text-xs text-red-600 mt-0.5">{errors.drugs[index]?.dosage?.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Frequency *</label>
                <select
                  {...register(`drugs.${index}.frequency`)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option>Once daily</option>
                  <option>Twice daily</option>
                  <option>Three times daily</option>
                  <option>As needed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Duration (days) *</label>
                <input
                  type="number"
                  {...register(`drugs.${index}.durationDays`, { valueAsNumber: true })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  placeholder="7"
                  min={1}
                  max={365}
                />
                {errors.drugs?.[index]?.durationDays && (
                  <p className="text-xs text-red-600 mt-0.5">{errors.drugs[index]?.durationDays?.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Instructions</label>
                <input
                  {...register(`drugs.${index}.instructions`)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  placeholder="e.g. After meals"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            append({ drugName: '', dosage: '', frequency: 'Once daily', durationDays: 7 })
          }
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Add Another Drug
        </button>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Clinical Notes (optional)</label>
          <textarea
            {...register('notes')}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Additional instructions or notes..."
          />
        </div>

        <button
          id="save-prescription-btn"
          type="submit"
          disabled={isSaving}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving Prescription...
            </>
          ) : (
            'Save & Send Prescription'
          )}
        </button>
      </form>
    </div>
  );
}
