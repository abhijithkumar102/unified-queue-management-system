import React from 'react';
import { motion } from 'framer-motion';

export const StatCard = ({ title, value, subtext, icon: Icon, color = 'blue', trend }) => {
  const colorMap = {
    blue: 'from-blue-500 to-indigo-600 text-blue-500 bg-blue-50 dark:bg-blue-950/40',
    purple: 'from-purple-500 to-pink-600 text-purple-500 bg-purple-50 dark:bg-purple-950/40',
    green: 'from-emerald-500 to-teal-600 text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40',
    amber: 'from-amber-500 to-orange-600 text-amber-500 bg-amber-50 dark:bg-amber-950/40',
    rose: 'from-rose-500 to-red-600 text-rose-500 bg-rose-50 dark:bg-rose-950/40'
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden shadow-glass border border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-3xl font-extrabold mt-2 text-slate-900 dark:text-slate-100">{value}</h3>
          {subtext && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{subtext}</p>}
          {trend && (
            <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-2">
              {trend} vs last week
            </span>
          )}
        </div>

        {Icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[color] || colorMap.blue}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorMap[color].split(' ')[0]} ${colorMap[color].split(' ')[1]}`}></div>
    </motion.div>
  );
};
