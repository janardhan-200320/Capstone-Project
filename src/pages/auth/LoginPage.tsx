import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Cross, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';
import { LoginCredentials } from '../../types/auth.types';

const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['patient', 'doctor', 'nurse', 'admin'] as const),
});

type LoginForm = z.infer<typeof LoginSchema>;

const roleOptions = [
  { value: 'patient', label: '🧑‍⚕️ Patient', desc: 'Access your health records & appointments' },
  { value: 'doctor', label: '👨‍⚕️ Doctor', desc: 'Manage patients & prescriptions' },
  { value: 'nurse', label: '👩‍⚕️ Nurse / Staff', desc: 'Bed management & medication rounds' },
  { value: 'admin', label: '🏥 Hospital Admin', desc: 'Revenue, inventory & compliance' },
];

// Demo credentials for each role
const demoCredentials: Record<string, { email: string; password: string }> = {
  patient: { email: 'patient@demo.com', password: 'Demo1234' },
  doctor: { email: 'doctor@demo.com', password: 'Demo1234' },
  nurse: { email: 'nurse@demo.com', password: 'Demo1234' },
  admin: { email: 'admin@demo.com', password: 'Demo1234' },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { role: 'patient' },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: LoginForm) => {
    setServerError('');
    try {
      const redirectTo = await login(data as LoginCredentials);
      navigate(redirectTo, { replace: true });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setServerError(
        error?.response?.data?.message ||
          'Invalid credentials. Make sure the selected role matches the demo account (e.g. select "Doctor" for doctor@demo.com).'
      );
    }
  };

  const fillDemo = (role: string) => {
    const creds = demoCredentials[role];
    if (creds) {
      setValue('email', creds.email);
      setValue('password', creds.password);
      setValue('role', role as LoginForm['role']);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-teal-50/20 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Cross className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-xl">MediCare HMS</p>
              <p className="text-blue-200 text-sm">Hospital Management System</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold leading-tight mb-4">
            AI-Powered<br />
            Healthcare at<br />
            Your Fingertips
          </h2>
          <p className="text-blue-100 text-lg leading-relaxed">
            Streamline hospital operations with intelligent patient management,
            real-time monitoring, and clinician decision support.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: '🤖', title: 'AI Diagnosis', desc: 'Smart clinical decision support' },
            { icon: '📊', title: 'Live Analytics', desc: 'Real-time hospital metrics' },
            { icon: '🛡️', title: 'HIPAA Compliant', desc: 'Secure medical data handling' },
            { icon: '⚡', title: 'Real-time', desc: 'Socket.io powered live updates' },
          ].map((feat) => (
            <div key={feat.title} className="bg-white/10 rounded-xl p-4 border border-white/10">
              <span className="text-2xl">{feat.icon}</span>
              <p className="font-semibold mt-2 text-sm">{feat.title}</p>
              <p className="text-blue-200 text-xs mt-0.5">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Cross className="w-5 h-5 text-white" />
            </div>
            <p className="font-bold text-gray-900">MediCare HMS</p>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
            <p className="text-gray-500">Sign in to your HMS account</p>
          </div>

          {/* Role selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Role</label>
            <div className="grid grid-cols-2 gap-2">
              {roleOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => { setValue('role', opt.value as LoginForm['role']); fillDemo(opt.value); }}
                  className={`p-3 rounded-lg border-2 text-left transition-all ${
                    selectedRole === opt.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <span className="text-base">{opt.label.split(' ')[0]}</span>
                  <p className="text-xs font-medium text-gray-800 mt-0.5 leading-tight">
                    {opt.label.split(' ').slice(1).join(' ')}
                  </p>
                </button>
              ))}
            </div>
            {errors.role && (
              <p className="text-xs text-red-600 mt-1">{errors.role.message}</p>
            )}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                {...register('email')}
                className={`w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
                }`}
                placeholder="you@hospital.com"
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  {...register('password')}
                  className={`w-full px-3 py-2.5 pr-10 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.password ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-end">
              <Link
                to={ROUTES.FORGOT_PASSWORD}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            {/* Server error */}
            {serverError && (
              <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <p className="text-sm text-red-700">{serverError}</p>
              </div>
            )}

            <button
              id="login-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-xs font-semibold text-amber-700 mb-2">🔑 Demo Mode</p>
            <p className="text-xs text-amber-600">
              Click any role card above to auto-fill demo credentials.
              All demo accounts use password: <code className="font-mono bg-amber-100 px-1 rounded">Demo1234</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
