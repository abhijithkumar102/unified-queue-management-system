import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { QRCodeCanvas } from 'qrcode.react';
import { downloadTokenPDF } from '../utils/pdfGenerator';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Ticket,
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Download,
  QrCode,
  ArrowRight,
  RefreshCw,
  X,
  Copy,
  Check,
  Building,
  Printer
} from 'lucide-react';

export const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    upcomingAppointments: 0,
    activeTokens: 0,
    completedAppointments: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedTokenModal, setSelectedTokenModal] = useState(null);
  const [copiedToken, setCopiedToken] = useState(false);
  const modalQrRef = useRef(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/user');
      if (res.data.success) {
        setBookings(res.data.data || []);
        if (res.data.stats) {
          setStats(res.data.stats);
        }
      }
    } catch (e) {
      console.error('Failed to load dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (tokenId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await api.put(`/bookings/cancel/${tokenId}`);
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (e) {
      alert('Unable to cancel booking.');
    }
  };

  const handleCopyToken = (tokenNumber) => {
    navigator.clipboard.writeText(tokenNumber);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  const handleDownloadPDF = (bookingItem) => {
    let qrDataUrl = null;
    if (modalQrRef.current) {
      qrDataUrl = modalQrRef.current.toDataURL('image/png');
    }
    downloadTokenPDF({
      ...bookingItem,
      token_number: bookingItem.token_number,
      organization_name: bookingItem.organization_name,
      service_name: bookingItem.service_name,
      booking_date: bookingItem.booking_date,
      time_slot: bookingItem.time_slot,
      position: bookingItem.position || 1,
      est_wait_time_mins: bookingItem.est_wait_time_mins || 10,
      user_name: user?.full_name || 'Alex Johnson'
    }, qrDataUrl);
  };

  // Find the primary active / upcoming appointment
  const activeBookings = bookings.filter(b => b.queue_status === 'Waiting' || b.queue_status === 'Serving');
  const upcomingAppointment = activeBookings[0] || bookings.find(b => b.status === 'Active') || null;
  const recentBookings = bookings.slice(0, 5);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Welcome Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome Back, {user?.full_name || 'Alex Johnson'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Review your upcoming appointments, current queue standing, and digital passes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/book-token">
            <Button className="py-2.5 px-4 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs" icon={Ticket}>
              Quick Book Token
            </Button>
          </Link>
          <button
            onClick={fetchDashboardData}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            title="Refresh dashboard"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Dashboard Statistics (4 Key Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Bookings */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Bookings</span>
            <Ticket className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalBookings}
          </div>
          <p className="text-[11px] text-slate-400">All registered appointments</p>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Upcoming</span>
            <Calendar className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.upcomingAppointments}
          </div>
          <p className="text-[11px] text-slate-400">Scheduled for today or later</p>
        </div>

        {/* Active Tokens */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Active In Queue</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.activeTokens}
          </div>
          <p className="text-[11px] text-slate-400">Tokens waiting or serving</p>
        </div>

        {/* Completed Appointments */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.completedAppointments}
          </div>
          <p className="text-[11px] text-slate-400">Successfully processed</p>
        </div>

      </div>

      {/* Main Sections: Upcoming Appointment & Current Queue Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Upcoming Appointment (2 Columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                Primary Appointment
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Upcoming Appointment
              </h2>
            </div>
            {upcomingAppointment && (
              <StatusBadge status={upcomingAppointment.queue_status || upcomingAppointment.status} />
            )}
          </div>

          {upcomingAppointment ? (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {upcomingAppointment.organization_name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {upcomingAppointment.service_name}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Token Number</span>
                    <span className="text-xl font-bold font-mono text-blue-600 dark:text-blue-400">
                      {upcomingAppointment.token_number}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Date</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-semibold">{upcomingAppointment.booking_date}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Time Slot</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-semibold">{upcomingAppointment.time_slot}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Queue Position</span>
                    <strong className="text-blue-600 dark:text-blue-400 font-bold">
                      {upcomingAppointment.position === 0 ? 'Serving Now' : `#${upcomingAppointment.position} in line`}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Estimated Wait</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                      ~{upcomingAppointment.est_wait_time_mins || 10} Mins
                    </strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons for Upcoming Appointment */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold"
                    icon={QrCode}
                    onClick={() => setSelectedTokenModal(upcomingAppointment)}
                  >
                    View Digital Pass
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    icon={Download}
                    onClick={() => handleDownloadPDF(upcomingAppointment)}
                  >
                    Download PDF
                  </Button>
                </div>

                {upcomingAppointment.status !== 'Cancelled' && upcomingAppointment.status !== 'Completed' && (
                  <button
                    onClick={() => handleCancelBooking(upcomingAppointment.token_id || upcomingAppointment.id)}
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="py-8 text-center space-y-2">
              <Calendar className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-xs text-slate-500">You do not have any upcoming appointments.</p>
              <Link to="/book-token">
                <Button size="sm" className="mt-2 bg-blue-600 text-white font-bold">
                  Book a Queue Token
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Current Queue Status (1 Column) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Live Monitor
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Current Queue Status
            </h2>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Central Hub Online</span>
            </div>

            {upcomingAppointment ? (
              <div className="space-y-2">
                <div className="text-3xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
                  {upcomingAppointment.token_number}
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
                  {upcomingAppointment.queue_status === 'Serving' ? 'Counter Call Active' : `Position #${upcomingAppointment.position} Next`}
                </div>
                <p className="text-[11px] text-slate-400 pt-1">
                  Estimated counter call in ~{upcomingAppointment.est_wait_time_mins || 10} minutes.
                </p>
              </div>
            ) : (
              <div className="py-4 space-y-1">
                <Clock className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="text-xs text-slate-500">No active queue reservation.</p>
              </div>
            )}
          </div>

          <Link to="/live-queue" className="block">
            <Button variant="outline" className="w-full text-xs font-semibold" icon={ArrowRight}>
              Open Full Live Queue Tracker
            </Button>
          </Link>
        </div>

      </div>

      {/* Recent Booking History Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Booking History
            </h2>
            <p className="text-xs text-slate-500">Most recent appointments and tickets issued from your account</p>
          </div>
          <Link to="/my-bookings" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            View All Bookings <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Token Number</th>
                <th className="p-3.5">Organization</th>
                <th className="p-3.5">Service Desk</th>
                <th className="p-3.5">Booking Date</th>
                <th className="p-3.5">Time Slot</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentBookings.length > 0 ? (
                recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">
                      {b.token_number}
                    </td>
                    <td className="p-3.5 font-semibold text-slate-900 dark:text-white">
                      {b.organization_name}
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400">
                      {b.service_name}
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400">
                      {b.booking_date}
                    </td>
                    <td className="p-3.5 font-medium text-slate-800 dark:text-slate-200">
                      {b.time_slot}
                    </td>
                    <td className="p-3.5">
                      <StatusBadge status={b.queue_status || b.status} />
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      <button
                        onClick={() => setSelectedTokenModal(b)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Pass
                      </button>
                      <button
                        onClick={() => handleDownloadPDF(b)}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-100"
                      >
                        PDF
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-400 text-xs">
                    No booking records found in database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Pass Modal */}
      {selectedTokenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs font-sans">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-sm w-full border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl relative">
            <div className="bg-blue-600 text-white p-5 text-center relative">
              <button
                onClick={() => setSelectedTokenModal(null)}
                className="absolute right-4 top-4 text-blue-200 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-200 block mb-1">
                UDQMS VERIFIED DIGITAL PASS
              </span>
              <h3 className="text-base font-bold text-white">{selectedTokenModal.organization_name}</h3>
              <p className="text-xs text-blue-100">{selectedTokenModal.service_name}</p>
            </div>

            <div className="p-6 text-center space-y-4">
              <div className="bg-slate-900 text-white p-3 rounded-xl flex items-center justify-between px-4">
                <span className="text-xs text-slate-400 font-mono">TOKEN:</span>
                <span className="text-xl font-bold font-mono text-cyan-400">{selectedTokenModal.token_number}</span>
                <button
                  onClick={() => handleCopyToken(selectedTokenModal.token_number)}
                  className="text-slate-400 hover:text-white"
                >
                  {copiedToken ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-3 bg-white rounded-2xl inline-block border-2 border-slate-200 shadow-sm">
                <QRCodeCanvas
                  ref={modalQrRef}
                  value={`UDQMS-TOKEN:${selectedTokenModal.token_number}`}
                  size={160}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-left text-xs bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
                <div>
                  <span className="text-[10px] text-slate-400 block">DATE</span>
                  <strong className="text-slate-800 dark:text-slate-200">{selectedTokenModal.booking_date}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">TIME SLOT</span>
                  <strong className="text-slate-800 dark:text-slate-200">{selectedTokenModal.time_slot}</strong>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  className="flex-1 py-2.5 text-xs font-bold bg-blue-600 text-white"
                  icon={Download}
                  onClick={() => handleDownloadPDF(selectedTokenModal)}
                >
                  Download PDF
                </Button>
                <Button
                  variant="outline"
                  className="py-2.5 px-4 text-xs font-semibold"
                  onClick={() => setSelectedTokenModal(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
