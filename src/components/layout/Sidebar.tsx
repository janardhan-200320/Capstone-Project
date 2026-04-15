import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  CreditCard,
  Stethoscope,
  ClipboardList,
  Pill,
  BedDouble,
  Activity,
  ArrowLeftRight,
  BarChart3,
  Package,
  Users,
  FileBarChart,
  Heart,
  ChevronLeft,
  ChevronRight,
  Cross,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { ROUTES, UserRole } from '../../constants/routes';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: Record<UserRole, NavItem[]> = {
  patient: [
    { label: 'Dashboard', href: ROUTES.PATIENT_DASHBOARD, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Book Appointment', href: ROUTES.PATIENT_BOOK_APPOINTMENT, icon: <Calendar className="w-5 h-5" /> },
    { label: 'My Records', href: ROUTES.PATIENT_RECORDS, icon: <FileText className="w-5 h-5" /> },
    { label: 'My Bills', href: ROUTES.PATIENT_BILLS, icon: <CreditCard className="w-5 h-5" /> },
  ],
  doctor: [
    { label: 'Dashboard', href: ROUTES.DOCTOR_DASHBOARD, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Consultation', href: '/doctor/consultation/new', icon: <Stethoscope className="w-5 h-5" /> },
    { label: 'Prescriptions', href: ROUTES.DOCTOR_PRESCRIPTIONS, icon: <Pill className="w-5 h-5" /> },
  ],
  nurse: [
    { label: 'Dashboard', href: ROUTES.NURSE_DASHBOARD, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Bed Management', href: ROUTES.NURSE_DASHBOARD, icon: <BedDouble className="w-5 h-5" /> },
    { label: 'Shift Handover', href: ROUTES.NURSE_HANDOVER, icon: <ArrowLeftRight className="w-5 h-5" /> },
  ],
  admin: [
    { label: 'Dashboard', href: ROUTES.ADMIN_DASHBOARD, icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Inventory', href: ROUTES.ADMIN_INVENTORY, icon: <Package className="w-5 h-5" /> },
    { label: 'Staff', href: ROUTES.ADMIN_STAFF, icon: <Users className="w-5 h-5" /> },
    { label: 'Reports', href: ROUTES.ADMIN_REPORTS, icon: <FileBarChart className="w-5 h-5" /> },
  ],
};

const roleColors: Record<UserRole, string> = {
  patient: 'from-blue-600 to-blue-700',
  doctor: 'from-teal-600 to-teal-700',
  nurse: 'from-purple-600 to-purple-700',
  admin: 'from-indigo-600 to-indigo-700',
};

const roleLabels: Record<UserRole, string> = {
  patient: 'Patient Portal',
  doctor: 'Doctor Portal',
  nurse: 'Nurse Station',
  admin: 'Admin Console',
};

export default function Sidebar() {
  const { role, user } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const items = role ? navItems[role] : [];
  const gradient = role ? roleColors[role] : 'from-blue-600 to-blue-700';
  const portalLabel = role ? roleLabels[role] : 'HMS';

  return (
    <aside
      className={clsx(
        'flex flex-col bg-white border-r border-gray-200 h-screen sticky top-0 z-40 transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo / Brand */}
      <div className={clsx('flex items-center gap-3 px-4 py-5 border-b border-gray-100', collapsed && 'justify-center px-0')}>
        <div className={clsx('flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white', gradient)}>
          <Cross className="w-5 h-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm leading-tight">MediCare HMS</p>
            <p className="text-xs text-gray-400 truncate">{portalLabel}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 overflow-y-auto custom-scrollbar">
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={clsx(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-100'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                    collapsed && 'justify-center px-0'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <span className={clsx(isActive ? 'text-blue-600' : 'text-gray-400')}>{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                  {!collapsed && isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User info at bottom */}
      {!collapsed && user && (
        <div className="px-3 py-4 border-t border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className={clsx('w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold flex-shrink-0', gradient)}>
              {user.fullName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.fullName}</p>
              <p className="text-xs text-gray-400 capitalize truncate">{user.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex items-center justify-center w-full py-3 border-t border-gray-100 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
