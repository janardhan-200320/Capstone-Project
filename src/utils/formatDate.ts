import { format, parseISO } from 'date-fns';

/**
 * Format an ISO date string to IST display format
 */
export function formatDate(isoDate: string, fmt = 'dd MMM yyyy'): string {
  try {
    return format(parseISO(isoDate), fmt);
  } catch {
    return isoDate;
  }
}

/**
 * Format an ISO datetime string to IST time display
 */
export function formatTime(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'hh:mm a');
  } catch {
    return isoDate;
  }
}

/**
 * Format an ISO datetime string to full IST date-time
 */
export function formatDateTime(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'dd MMM yyyy, hh:mm a');
  } catch {
    return isoDate;
  }
}

/**
 * Format a time slot string (e.g., "09:00") to display format
 */
export function formatTimeSlot(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}
