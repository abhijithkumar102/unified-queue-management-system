import React from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';

export const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};
