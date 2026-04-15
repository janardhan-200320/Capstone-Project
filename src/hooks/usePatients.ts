import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { patientApi } from '../api/patient.api';
import { Appointment } from '../types/patient.types';

export function usePatientQueue(doctorId: string) {
  return useQuery({
    queryKey: ['patientQueue', doctorId],
    queryFn: () => patientApi.getTodaysQueue(doctorId),
    enabled: !!doctorId,
    refetchInterval: 30000, // Refetch every 30s
  });
}

export function usePatientRecord(patientId: string) {
  return useQuery({
    queryKey: ['patient', patientId],
    queryFn: () => patientApi.getRecord(patientId),
    enabled: !!patientId,
  });
}

export function usePatientAppointments(patientId: string) {
  return useQuery({
    queryKey: ['appointments', patientId],
    queryFn: () => patientApi.getAllAppointments(patientId),
    enabled: !!patientId,
  });
}

export function usePatientPrescriptions(patientId: string) {
  return useQuery({
    queryKey: ['prescriptions', patientId],
    queryFn: () => patientApi.getPrescriptions(patientId),
    enabled: !!patientId,
  });
}

export function usePatientBills(patientId: string) {
  return useQuery({
    queryKey: ['bills', patientId],
    queryFn: () => patientApi.getBills(patientId),
    enabled: !!patientId,
  });
}

export function useBookAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Appointment, 'id' | 'status' | 'doctorName'>) =>
      patientApi.bookAppointment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patientQueue'] });
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
}

export function useAvailableSlots(doctorId: string, date: string) {
  return useQuery({
    queryKey: ['slots', doctorId, date],
    queryFn: () => patientApi.getAvailableSlots(doctorId, date),
    enabled: !!doctorId && !!date,
  });
}
