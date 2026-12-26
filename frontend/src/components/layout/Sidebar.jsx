import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { RoleBadge } from '../ui/Badge';
import {
  LayoutDashboard,
  Ticket,
  Clock,
  Bell,
  User,
  Users,
  BarChart3,
  Layers,
  LogOut,
  Sliders,
  Building2,
  ChevronRight
} from 'lucide-react';

export const Sidebar = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Define role-specific navigation menus
  const userNav = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Book Token', path: '/book-token', icon: Ticket },
    { name: 'Live Queue', path: '/live-queue', icon: Clock },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const operatorNav = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Queue Console', path: '/admin/queues', icon: Sliders },
    { name: 'Live Queue', path: '/live-queue', icon: Clock },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const adminNav = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Queues & Counter', path: '/admin/queues', icon: Sliders },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const navItems = user?.role === 'admin' ? adminNav : user?.role === 'operator' ? operatorNav : userNav;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none transition-all duration-200">
      
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
          <Layers className="w-4 h-4" />
        </div>
        <div>
          <span className="text-base font-bold text-white tracking-tight block">UDQMS</span>
          <span className="text-[10px] text-slate-400 block -mt-1 font-medium">Enterprise Queue System</span>
        </div>
      </div>

      {/* Role Badge Bar */}
      <div className="px-6 py-3 border-b border-slate-800/60 bg-slate-950/40 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider">Console Mode</span>
        <RoleBadge role={user?.role} />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile & Logout */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt="Avatar"
            className="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0"
          />
          <div className="overflow-hidden">
            <span className="block text-xs font-bold text-white truncate">{user?.full_name || 'Alex Johnson'}</span>
            <span className="block text-[10px] text-slate-400 truncate">{user?.email}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800 hover:bg-rose-950/80 text-slate-300 hover:text-rose-400 text-xs font-semibold border border-slate-700 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

    </aside>
  );
};
