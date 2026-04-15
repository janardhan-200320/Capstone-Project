import { useCallback } from 'react';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/auth.api';
import type { LoginCredentials, AuthUser } from '../types/auth.types';
import { getRoleDashboard } from '../utils/roleRedirect';

// ─── Demo accounts (no backend needed) ───────────────────────────────────────
const DEMO_USERS: Record<string, AuthUser & { password: string }> = {
  'patient@demo.com': {
    id: 'demo-patient-001',
    fullName: 'Priya Sharma',
    email: 'patient@demo.com',
    role: 'patient',
    department: undefined,
    password: 'Demo1234',
  },
  'doctor@demo.com': {
    id: 'demo-doctor-001',
    fullName: 'Dr. Arjun Mehta',
    email: 'doctor@demo.com',
    role: 'doctor',
    department: 'Cardiology',
    password: 'Demo1234',
  },
  'nurse@demo.com': {
    id: 'demo-nurse-001',
    fullName: 'Sunita Desai',
    email: 'nurse@demo.com',
    role: 'nurse',
    department: 'ICU',
    password: 'Demo1234',
  },
  'admin@demo.com': {
    id: 'demo-admin-001',
    fullName: 'Ramesh Iyer',
    email: 'admin@demo.com',
    role: 'admin',
    department: 'Administration',
    password: 'Demo1234',
  },
};

function tryDemoLogin(credentials: LoginCredentials): AuthUser | null {
  const demo = DEMO_USERS[credentials.email.toLowerCase()];
  if (demo && demo.password === credentials.password && demo.role === credentials.role) {
    // Return user without the password field
    const { password: _pw, ...user } = demo;
    return user;
  }
  return null;
}
// ─────────────────────────────────────────────────────────────────────────────

export function useAuth() {
  const { user, role, accessToken, isAuthenticated, setAuth, clearAuth } = useAuthStore();

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      // ── Demo mode: bypass API if credentials match demo accounts ──
      const demoUser = tryDemoLogin(credentials);
      if (demoUser) {
        const mockToken = `demo-token-${demoUser.role}-${Date.now()}`;
        setAuth(demoUser, mockToken);
        return getRoleDashboard(demoUser.role);
      }

      // ── Real API call (when backend is available) ──
      const response = await authApi.login(credentials);
      setAuth(response.user, response.accessToken);
      return getRoleDashboard(response.user.role);
    },
    [setAuth]
  );

  const logout = useCallback(async () => {
    try {
      // Only call logout API if not a demo session
      if (accessToken && !accessToken.startsWith('demo-token-')) {
        await authApi.logout();
      }
    } finally {
      clearAuth();
    }
  }, [clearAuth, accessToken]);

  return { user, role, accessToken, isAuthenticated, login, logout };
}
