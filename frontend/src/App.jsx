import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ToastProvider } from './components/ui/Toast';
import { AppShell } from './components/layout/AppShell';

// Authentication Pages
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';

// Citizen User Pages
import { UserDashboard } from './pages/UserDashboard';
import { BookTokenPage } from './pages/BookTokenPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { LiveQueuePage } from './pages/LiveQueuePage';
import { ProfilePage } from './pages/ProfilePage';

// Staff & Operator Console
import { StaffDashboard } from './pages/StaffDashboard';

// Administrator Console
import { AdminDashboard } from './pages/AdminDashboard';
import { ReportsPage } from './pages/ReportsPage';

// Smart Home Redirect Component
const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  if (user.role === 'operator' || user.role === 'staff') {
    return <Navigate to="/staff" replace />;
  }
  return <Navigate to="/dashboard" replace />;
};

// Strict Role Guard Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Normalize operator and staff
    const isStaff = (user.role === 'operator' || user.role === 'staff');
    if (isStaff && (allowedRoles.includes('operator') || allowedRoles.includes('staff'))) {
      return children;
    }
    // Redirect to user's authorized home
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (isStaff) return <Navigate to="/staff" replace />;
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

export default function App() {
  return (
    <ToastProvider>
      <AppShell>
        <Routes>
          {/* Default Root Redirect to Login / Authorized Home */}
          <Route path="/" element={<HomeRedirect />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />

          {/* Public / Shared Live Queue Tracking */}
          <Route path="/live-queue" element={<LiveQueuePage />} />

          {/* Citizen User Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/book-token"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <BookTokenPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />

          {/* Shared Profile Route */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Staff Operator Dedicated Console */}
          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRoles={['operator', 'staff', 'admin']}>
                <StaffDashboard />
              </ProtectedRoute>
            }
          />

          {/* Administrator Protected Console */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute allowedRoles={['admin', 'operator', 'staff']}>
                <ReportsPage />
              </ProtectedRoute>
            }
          />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </ToastProvider>
  );
}
