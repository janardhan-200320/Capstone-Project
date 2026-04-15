export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'patient' | 'doctor' | 'nurse' | 'admin';
  department?: string;
  avatarUrl?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: 'patient' | 'doctor' | 'nurse' | 'admin';
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface AuthState {
  user: AuthUser | null;
  role: AuthUser['role'] | null;
  accessToken: string | null;
  isAuthenticated: boolean;
}
