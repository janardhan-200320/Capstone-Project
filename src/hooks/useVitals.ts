import { useState, useEffect } from 'react';
import { useSocket } from './useSocket';
import { VitalsReading } from '../types/nurse.types';

export function useVitals(initialVitals: VitalsReading[] = []) {
  const [vitals, setVitals] = useState<VitalsReading[]>(initialVitals);
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on('vitals:update', (newVital: VitalsReading) => {
      setVitals((prev) => {
        const idx = prev.findIndex((v) => v.patientId === newVital.patientId);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = newVital;
          return updated;
        }
        return [...prev, newVital];
      });
    });

    return () => {
      socket.off('vitals:update');
    };
  }, [socket]);

  useEffect(() => {
    setVitals(initialVitals);
  }, [initialVitals.length]);

  return vitals;
}
