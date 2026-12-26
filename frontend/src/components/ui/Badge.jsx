import React from 'react';

export const StatusBadge = ({ status, className = '' }) => {
  const statusStyles = {
    Waiting: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
    Serving: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
    Completed: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900',
    Skipped: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    'No-Show': 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
    Cancelled: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
    Active: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
    Paused: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
    Stopped: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  };

  const style = statusStyles[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style} ${className}`}>
      {status}
    </span>
  );
};

export const RoleBadge = ({ role }) => {
  const roleStyles = {
    admin: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    operator: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    staff: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    user: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
  };

  const normalized = (role === 'operator' ? 'STAFF' : (role || 'USER')).toUpperCase();
  const style = roleStyles[role] || roleStyles.user;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${style}`}>
      {normalized}
    </span>
  );
};
