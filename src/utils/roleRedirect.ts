import { UserRole, ROLE_DASHBOARDS } from '../constants/routes';

/**
 * Returns the dashboard path for a given role
 */
export function getRoleDashboard(role: UserRole | null): string {
  if (!role) return '/login';
  return ROLE_DASHBOARDS[role] || '/login';
}

/**
 * Checks if a given path belongs to the user's role
 */
export function canAccessPath(role: UserRole | null, path: string): boolean {
  if (!role) return false;
  return path.startsWith(`/${role}`);
}
