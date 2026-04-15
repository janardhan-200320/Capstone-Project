import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, CheckCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';

const DEPARTMENTS = ['Cardiology', 'Neurology', 'Orthopaedics', 'Paediatrics', 'Gynaecology', 'General Medicine', 'ENT', 'Dermatology', 'Ophthalmology', 'Psychiatry'] as const;

const AppointmentSchema = z.object({
  doctorId: z.string().min(1, 'Please select a doctor'),
  department: z.string().min(1, 'Please select a department'),
  date: z.string().refine((d) => new Date(d) > new Date(), { message: 'Please select a future date' }),
  timeSlot: z.string().min(1, 'Please select a time slot'),
  reason: z.string().min(10, 'Reason must be at least 10 characters').max(500, 'Reason must be under 500 characters'),
});

type AppointmentForm = z.infer<typeof AppointmentSchema>;

const mockDoctors: Record<string, { id: string; name: string }[]> = {
  Cardiology: [{ id: 'd1', name: 'Dr. Arjun Mehta' }, { id: 'd2', name: 'Dr. Ravi Kumar' }],
  Neurology: [{ id: 'd3', name: 'Dr. Priya Rao' }],
  Orthopaedics: [{ id: 'd4', name: 'Dr. Suresh Reddy' }, { id: 'd5', name: 'Dr. Vinod Sharma' }],
  Paediatrics: [{ id: 'd6', name: 'Dr. Meena Singh' }],
  Gynaecology: [{ id: 'd7', name: 'Dr. Sunita Desai' }],
  'General Medicine': [{ id: 'd8', name: 'Dr. Rahul Gupta' }, { id: 'd9', name: 'Dr. Anjali Nair' }],
  ENT: [{ id: 'd10', name: 'Dr. Krishnan P.' }],
  Dermatology: [{ id: 'd11', name: 'Dr. Pooja Shah' }],
  Ophthalmology: [{ id: 'd12', name: 'Dr. Arun Patel' }],
  Psychiatry: [{ id: 'd13', name: 'Dr. Deepa Menon' }],
};

const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

export default function BookAppointment() {
  const [success, setSuccess] = useState(false);
  const [selectedDept, setSelectedDept] = useState<string>('');

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<AppointmentForm>({
    resolver: zodResolver(AppointmentSchema),
  });

  const department = watch('department');

  const onSubmit = async (data: AppointmentForm) => {
    await new Promise((r) => setTimeout(r, 1500));
    setSuccess(true);
  };

  if (success) {
    return (
      <DashboardLayout pageTitle="Book Appointment">
        <div className="max-w-md mx-auto mt-16 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Appointment Booked!</h2>
          <p className="text-gray-500 text-sm mb-6">
            Your appointment has been confirmed. You'll receive an SMS confirmation shortly.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Book Another
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle="Book Appointment">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Book an Appointment</h2>
            <p className="text-sm text-gray-500">Schedule a visit with our specialists</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-gray-200 rounded-xl p-6 shadow-card space-y-5">
          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
            <select
              {...register('department')}
              onChange={(e) => setSelectedDept(e.target.value)}
              className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.department ? 'border-red-400' : 'border-gray-200'}`}
            >
              <option value="">Select department...</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.department && <p className="text-xs text-red-600 mt-1">{errors.department.message}</p>}
          </div>

          {/* Doctor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Doctor *</label>
            <select
              {...register('doctorId')}
              className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.doctorId ? 'border-red-400' : 'border-gray-200'}`}
            >
              <option value="">Select doctor...</option>
              {(mockDoctors[department] || []).map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
            {errors.doctorId && <p className="text-xs text-red-600 mt-1">{errors.doctorId.message}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
            <input
              type="date"
              {...register('date')}
              min={new Date().toISOString().split('T')[0]}
              className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.date ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
            />
            {errors.date && <p className="text-xs text-red-600 mt-1">{errors.date.message}</p>}
          </div>

          {/* Time slot */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot *</label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <label key={slot}>
                  <input type="radio" value={slot} {...register('timeSlot')} className="sr-only peer" />
                  <div className="peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 border border-gray-200 rounded-lg p-2 text-center text-xs cursor-pointer hover:border-blue-400 transition-colors text-gray-700">
                    {slot}
                  </div>
                </label>
              ))}
            </div>
            {errors.timeSlot && <p className="text-xs text-red-600 mt-1">{errors.timeSlot.message}</p>}
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit *</label>
            <textarea
              {...register('reason')}
              rows={3}
              className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${errors.reason ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
              placeholder="Describe your symptoms or reason for the visit..."
            />
            {errors.reason && <p className="text-xs text-red-600 mt-1">{errors.reason.message}</p>}
          </div>

          <button
            id="book-appointment-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Booking...
              </>
            ) : 'Confirm Appointment'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
