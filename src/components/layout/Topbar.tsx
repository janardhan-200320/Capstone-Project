import React from 'react';
import { LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';
import { useAuth } from '../../hooks/useAuth';
import NotificationBell from '../shared/NotificationBell';
import { ROUTES, UserRole } from '../../constants/routes';

const roleChipColors: Record<UserRole, string> = {
  patient: 'bg-blue-100 text-blue-700',
  doctor: 'bg-teal-100 text-teal-700',
  nurse: 'bg-purple-100 text-purple-700',
  admin: 'bg-indigo-100 text-indigo-700',
};

const roleGradients: Record<UserRole, string> = {
  patient: 'from-blue-500 to-blue-600',
  doctor: 'from-teal-500 to-teal-600',
  nurse: 'from-purple-500 to-purple-600',
  admin: 'from-indigo-500 to-indigo-600',
};

interface TopbarProps {
  pageTitle?: string;
}

export default function Topbar({ pageTitle }: TopbarProps) {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const chipClass = role ? roleChipColors[role] : 'bg-gray-100 text-gray-700';
  const gradient = role ? roleGradients[role] : 'from-blue-500 to-blue-600';

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        {pageTitle && (
          <h1 className="text-base font-semibold text-gray-900">{pageTitle}</h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <NotificationBell />

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200" />

        {/* User info */}
        <div className="flex items-center gap-2.5">
          <div className={clsx('w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold', gradient)}>
            {user?.fullName?.charAt(0).toUpperCase() || '?'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900 leading-tight">{user?.fullName}</p>
            <span className={clsx('text-[10px] font-semibold px-1.5 py-0.5 rounded-full capitalize', chipClass)}>
              {role}
            </span>
          </div>
        </div>

        {/* Logout */}
        <button
          id="topbar-logout-btn"
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
          title="Logout"
          aria-label="Logout"
        >
          <LogOut className="w-4.5 h-4.5" />
        </button>
      </div>
    </header>
  );
}
