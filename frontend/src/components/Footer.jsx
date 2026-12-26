import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">UDQMS</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Unified Digital Queue Management System for hospitals, financial institutions, government centers, and public transport hubs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/book-token" className="hover:text-white transition-colors">Book Queue Token</Link></li>
              <li><Link to="/live-queue" className="hover:text-white transition-colors">Live Queue Tracker</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">User Dashboard</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Staff Login</Link></li>
            </ul>
          </div>

          {/* Organization Categories */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Services</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-400">Hospitals & Clinics</span></li>
              <li><span className="text-slate-400">Banking Counters</span></li>
              <li><span className="text-slate-400">Passport Seva Kendras</span></li>
              <li><span className="text-slate-400">Regional Transport Offices</span></li>
            </ul>
          </div>

          {/* System Status */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">System Information</h4>
            <p className="text-xs text-slate-400">
              Enterprise Digital Queue Infrastructure.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              All Queue Counters Operational
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Unified Digital Queue Management System (UDQMS). All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
