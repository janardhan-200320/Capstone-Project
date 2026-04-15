import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';
import { useBedStore } from '../store/bedStore';
import { useNotificationStore } from '../store/notificationStore';
import { Bed } from '../types/nurse.types';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:8000';

let socketInstance: Socket | null = null;

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const { isAuthenticated, accessToken } = useAuthStore();
  const { updateBed } = useBedStore();
  const { addNotification } = useNotificationStore();

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    if (!socketInstance) {
      socketInstance = io(SOCKET_URL, {
        auth: { token: accessToken },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
      });
    }

    socketRef.current = socketInstance;
    const socket = socketRef.current;

    socket.on('connect', () => {
      console.info('[Socket] Connected:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.info('[Socket] Disconnected:', reason);
    });

    socket.on('bed:updated', (bed: Bed) => {
      updateBed(bed);
    });

    socket.on('vitals:alert', (data: { patientName: string; message: string }) => {
      addNotification({
        type: 'vitals:alert',
        title: `Vitals Alert — ${data.patientName}`,
        message: data.message,
      });
    });

    socket.on('medication:due', (data: { patientName: string; drugName: string; time: string }) => {
      addNotification({
        type: 'medication:due',
        title: 'Medication Due',
        message: `${data.drugName} for ${data.patientName} at ${data.time}`,
      });
    });

    socket.on('appointment:booked', (data: { patientName: string; time: string }) => {
      addNotification({
        type: 'appointment:booked',
        title: 'New Appointment',
        message: `${data.patientName} booked for ${data.time}`,
      });
    });

    socket.on('inventory:low', (data: { itemName: string; daysRemaining: number }) => {
      addNotification({
        type: 'inventory:low',
        title: 'Low Inventory Alert',
        message: `${data.itemName} — ${data.daysRemaining} days remaining`,
      });
    });

    return () => {
      socket.off('bed:updated');
      socket.off('vitals:alert');
      socket.off('medication:due');
      socket.off('appointment:booked');
      socket.off('inventory:low');
    };
  }, [isAuthenticated, accessToken, updateBed, addNotification]);

  const disconnect = () => {
    if (socketInstance) {
      socketInstance.disconnect();
      socketInstance = null;
    }
  };

  return { socket: socketRef.current, disconnect };
}
