// Simple toast utility placeholder - in a real app would use a toast library
export default function toast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  console.log(`[${type.toUpperCase()}] ${message}`);
}
