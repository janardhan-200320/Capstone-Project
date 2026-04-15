import React, { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ROUTES, UserRole } from '../constants/routes';
import { getRoleDashboard } from '../utils/roleRedirect';
import LoadingSpinner from '../components/shared/LoadingSpinner';

// Lazy loaded auth pages
const LoginPage = React.lazy(() => import('../pages/auth/LoginPage'));
const ForgotPassword = React.lazy(() => import('../pages/auth/ForgotPassword'));

// Lazy loaded Patient pages
const PatientDashboard = React.lazy(() => import('../pages/patient/PatientDashboard'));
const BookAppointment = React.lazy(() => import('../pages/patient/BookAppointment'));
const MyRecords = React.lazy(() => import('../pages/patient/MyRecords'));
const MyBills = React.lazy(() => import('../pages/patient/MyBills'));

// Lazy loaded Doctor pages
const DoctorDashboard = React.lazy(() => import('../pages/doctor/DoctorDashboard'));
const ConsultationPage = React.lazy(() => import('../pages/doctor/ConsultationPage'));
const PrescriptionsPage = React.lazy(() => import('../pages/doctor/PrescriptionsPage'));

// Lazy loaded Nurse pages
const NurseDashboard = React.lazy(() => import('../pages/nurse/NurseDashboard'));
const HandoverPage = React.lazy(() => import('../pages/nurse/HandoverPage'));

// Lazy loaded Admin pages
const AdminDashboard = React.lazy(() => import('../pages/admin/AdminDashboard'));
const InventoryPage = React.lazy(() => import('../pages/admin/InventoryPage'));
const StaffPage = React.lazy(() => import('../pages/admin/StaffPage'));
const ReportsPage = React.lazy(() => import('../pages/admin/ReportsPage'));

// Private route guard
function PrivateRoute({
  children,
  allowedRole,
}: {
  children: React.ReactNode;
  allowedRole?: UserRole;
}) {
  const { isAuthenticated, role } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={getRoleDashboard(role)} replace />;
  }

  return <>{children}</>;
}

export default function AppRouter() {
  const { isAuthenticated, role } = useAuthStore();

  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center"><LoadingSpinner size="lg" /></div>}>
      <Routes>
        {/* Root redirect */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to={getRoleDashboard(role)} replace />
            ) : (
              <Navigate to={ROUTES.LOGIN} replace />
            )
          }
        />

        {/* Public routes */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />

        {/* Patient routes */}
        <Route
          path={ROUTES.PATIENT_DASHBOARD}
          element={
            <PrivateRoute allowedRole="patient">
              <PatientDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.PATIENT_BOOK_APPOINTMENT}
          element={
            <PrivateRoute allowedRole="patient">
              <BookAppointment />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.PATIENT_RECORDS}
          element={
            <PrivateRoute allowedRole="patient">
              <MyRecords />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.PATIENT_BILLS}
          element={
            <PrivateRoute allowedRole="patient">
              <MyBills />
            </PrivateRoute>
          }
        />

        {/* Doctor routes */}
        <Route
          path={ROUTES.DOCTOR_DASHBOARD}
          element={
            <PrivateRoute allowedRole="doctor">
              <DoctorDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.DOCTOR_CONSULTATION}
          element={
            <PrivateRoute allowedRole="doctor">
              <ConsultationPage />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.DOCTOR_PRESCRIPTIONS}
          element={
            <PrivateRoute allowedRole="doctor">
              <PrescriptionsPage />
            </PrivateRoute>
          }
        />

        {/* Nurse routes */}
        <Route
          path={ROUTES.NURSE_DASHBOARD}
          element={
            <PrivateRoute allowedRole="nurse">
              <NurseDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.NURSE_HANDOVER}
          element={
            <PrivateRoute allowedRole="nurse">
              <HandoverPage />
            </PrivateRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path={ROUTES.ADMIN_DASHBOARD}
          element={
            <PrivateRoute allowedRole="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.ADMIN_INVENTORY}
          element={
            <PrivateRoute allowedRole="admin">
              <InventoryPage />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.ADMIN_STAFF}
          element={
            <PrivateRoute allowedRole="admin">
              <StaffPage />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.ADMIN_REPORTS}
          element={
            <PrivateRoute allowedRole="admin">
              <ReportsPage />
            </PrivateRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
