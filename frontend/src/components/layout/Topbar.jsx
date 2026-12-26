import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Bell, Search, ChevronRight } from 'lucide-react';

export const Topbar = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/dashboard') return [{ label: 'Console' }, { label: 'User Dashboard' }];
    if (path === '/book-token') return [{ label: 'Tokens' }, { label: 'Book Queue Token' }];
    if (path === '/live-queue') return [{ label: 'Queue' }, { label: 'Live Counter Monitor' }];
    if (path === '/admin') return [{ label: 'Administration' }, { label: 'System Overview' }];
    if (path === '/admin/queues') return [{ label: 'Administration' }, { label: 'Queue Control Console' }];
    if (path === '/admin/users') return [{ label: 'Administration' }, { label: 'User Management' }];
    if (path === '/reports') return [{ label: 'Analytics' }, { label: 'Throughput Reports' }];
    if (path === '/notifications') return [{ label: 'User' }, { label: 'Notification Center' }];
    if (path === '/profile') return [{ label: 'User' }, { label: 'Account Settings' }];
    return [{ label: 'UDQMS Platform' }];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between transition-colors shrink-0">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        {breadcrumbs.map((b, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            <span className={idx === breadcrumbs.length - 1 ? 'text-slate-900 dark:text-white font-bold' : ''}>
              {b.label}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Search shortcut preview */}
        <div className="relative hidden md:block">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search tokens or queues..."
            className="pl-8 pr-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 rounded-lg border border-transparent focus:border-blue-500 focus:outline-none w-48 text-slate-800 dark:text-slate-200"
          />
        </div>

        {/* Notifications Icon Link */}
        <Link
          to="/notifications"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white relative transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600"></span>
        </Link>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* User Mini Avatar */}
        <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt="Avatar"
            className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
          />
        </Link>
      </div>

    </header>
  );
};
