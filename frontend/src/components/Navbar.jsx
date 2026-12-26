import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  LayoutDashboard,
  Ticket,
  Clock,
  BookMarked,
  User,
  LogOut,
  Menu,
  X,
  Sliders,
  Users,
  BarChart3
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 font-sans shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <Link
            to={user ? (user.role === 'admin' ? '/admin' : user.role === 'operator' || user.role === 'staff' ? '/staff' : '/dashboard') : '/login'}
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">UDQMS</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {user ? (
              user.role === 'user' ? (
                <>
                  <Link
                    to="/dashboard"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/dashboard') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>

                  <Link
                    to="/book-token"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/book-token') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Ticket className="w-4 h-4" />
                    Book Token
                  </Link>

                  <Link
                    to="/live-queue"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/live-queue') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    Live Queue
                  </Link>

                  <Link
                    to="/my-bookings"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/my-bookings') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <BookMarked className="w-4 h-4" />
                    My Bookings
                  </Link>

                  <Link
                    to="/profile"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/profile') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </>
              ) : user.role === 'operator' || user.role === 'staff' ? (
                <>
                  <Link
                    to="/staff"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/staff') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Sliders className="w-4 h-4" />
                    Staff Counter
                  </Link>

                  <Link
                    to="/live-queue"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/live-queue') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    Live Queue
                  </Link>

                  <Link
                    to="/profile"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/profile') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/admin"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/admin') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>

                  <Link
                    to="/live-queue"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/live-queue') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    Live Queue
                  </Link>

                  <Link
                    to="/admin/users"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/admin/users') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    Users
                  </Link>

                  <Link
                    to="/reports"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/reports') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    Reports
                  </Link>

                  <Link
                    to="/profile"
                    className={`px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                      isActive('/profile') ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </>
              )
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-3.5 py-2 rounded-lg transition-colors ${
                    isActive('/login') ? 'text-blue-600 font-bold' : 'hover:bg-slate-100'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors shadow-xs"
                >
                  Create Account
                </Link>
              </>
            )}
          </nav>

          {/* User Status & Logout */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    {user.full_name || 'Alex Johnson'}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block -mt-0.5">
                    {user.role === 'operator' ? 'Staff' : user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-rose-600 flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : null}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
          {user ? (
            <>
              {user.role === 'user' && (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/book-token"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Book Token
                  </Link>
                  <Link
                    to="/live-queue"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Live Queue
                  </Link>
                  <Link
                    to="/my-bookings"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    My Bookings
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Profile
                  </Link>
                </>
              )}
              {user.role !== 'user' && (
                <>
                  <Link
                    to={user.role === 'admin' ? '/admin' : '/staff'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Console
                  </Link>
                  <Link
                    to="/live-queue"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Live Queue
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Profile
                  </Link>
                </>
              )}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left py-2 text-xs font-bold text-rose-600 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs font-bold text-blue-600"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs font-bold text-slate-700"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};
