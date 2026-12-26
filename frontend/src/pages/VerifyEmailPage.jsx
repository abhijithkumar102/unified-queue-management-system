import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const VerifyEmailPage = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl gradient-bg mx-auto flex items-center justify-center text-white shadow-blue-glow">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <div className="glass-card p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-glass space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Email Verified!</h2>
          <p className="text-sm text-slate-500">Your account is fully activated. You can now book queue tokens across all organizations.</p>

          <Link
            to="/book-token"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 font-bold text-white gradient-bg rounded-xl shadow-blue-glow hover:opacity-95 transition-opacity text-sm mt-4"
          >
            Book Your First Token <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
