import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { QRCodeCanvas } from 'qrcode.react';
import { downloadTokenPDF } from '../utils/pdfGenerator';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Ticket,
  Search,
  Filter,
  Download,
  QrCode,
  X,
  Copy,
  Check,
  Calendar,
  Clock,
  Building,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export const MyBookingsPage = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [copiedToken, setCopiedToken] = useState(false);
  const modalQrRef = useRef(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/user');
      if (res.data.success) {
        setBookings(res.data.data || []);
      }
    } catch (e) {
      console.error('Error fetching bookings:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (tokenId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await api.put(`/bookings/cancel/${tokenId}`);
      if (res.data.success) {
        fetchBookings();
      }
    } catch (e) {
      alert('Unable to cancel booking.');
    }
  };

  const handleDownloadPDF = (item) => {
    let qrDataUrl = null;
    if (modalQrRef.current) {
      qrDataUrl = modalQrRef.current.toDataURL('image/png');
    }
    downloadTokenPDF({
      ...item,
      token_number: item.token_number,
      organization_name: item.organization_name,
      service_name: item.service_name,
      booking_date: item.booking_date,
      time_slot: item.time_slot,
      position: item.position || 1,
      est_wait_time_mins: item.est_wait_time_mins || 10,
      user_name: user?.full_name || 'Alex Johnson'
    }, qrDataUrl);
  };

  const handleCopy = (tokenNum) => {
    navigator.clipboard.writeText(tokenNum);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  // Filter bookings based on search & status
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.token_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.organization_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.service_name.toLowerCase().includes(searchQuery.toLowerCase());

    const currentStatus = b.queue_status || b.status;
    const matchesStatus =
      statusFilter === 'All' || currentStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Bookings & Queue Passes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            View booking history, download scannable PDF tickets, and manage appointments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/book-token">
            <Button size="sm" className="bg-blue-600 text-white font-bold" icon={Ticket}>
              Book New Token
            </Button>
          </Link>
          <button
            onClick={fetchBookings}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by token number, organization or service..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 w-full sm:w-auto"
          >
            <option value="All">All Statuses</option>
            <option value="Waiting">Waiting</option>
            <option value="Serving">Serving</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="No-Show">No-Show</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Token Number</th>
                <th className="p-4">Organization</th>
                <th className="p-4">Service</th>
                <th className="p-4">Booking Date</th>
                <th className="p-4">Time Slot</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((item) => {
                  const currentStatus = item.queue_status || item.status;
                  const isCancellable = currentStatus === 'Active' || currentStatus === 'Waiting';
                  return (
                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                        {item.token_number}
                      </td>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white">
                        {item.organization_name}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">
                        {item.service_name}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">
                        {item.booking_date}
                      </td>
                      <td className="p-4 font-medium text-slate-800 dark:text-slate-200">
                        {item.time_slot}
                      </td>
                      <td className="p-4">
                        <StatusBadge status={currentStatus} />
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setSelectedBooking(item)}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(item)}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-100"
                        >
                          PDF
                        </button>
                        {isCancellable && (
                          <button
                            onClick={() => handleCancelBooking(item.token_id || item.id)}
                            className="px-2.5 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    No matching bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details & QR Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs font-sans">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-sm w-full border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl relative">
            <div className="bg-blue-600 text-white p-5 text-center relative">
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute right-4 top-4 text-blue-200 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-200 block mb-1">
                UDQMS VERIFIED DIGITAL PASS
              </span>
              <h3 className="text-base font-bold text-white">{selectedBooking.organization_name}</h3>
              <p className="text-xs text-blue-100">{selectedBooking.service_name}</p>
            </div>

            <div className="p-6 text-center space-y-4">
              <div className="bg-slate-900 text-white p-3 rounded-xl flex items-center justify-between px-4">
                <span className="text-xs text-slate-400 font-mono">TOKEN:</span>
                <span className="text-xl font-bold font-mono text-cyan-400">{selectedBooking.token_number}</span>
                <button
                  onClick={() => handleCopy(selectedBooking.token_number)}
                  className="text-slate-400 hover:text-white"
                >
                  {copiedToken ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-3 bg-white rounded-2xl inline-block border-2 border-slate-200 shadow-sm">
                <QRCodeCanvas
                  ref={modalQrRef}
                  value={`UDQMS-TOKEN:${selectedBooking.token_number}`}
                  size={160}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-left text-xs bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
                <div>
                  <span className="text-[10px] text-slate-400 block">DATE</span>
                  <strong className="text-slate-800 dark:text-slate-200">{selectedBooking.booking_date}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">TIME SLOT</span>
                  <strong className="text-slate-800 dark:text-slate-200">{selectedBooking.time_slot}</strong>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-[10px] text-slate-400 block">STATUS</span>
                  <StatusBadge status={selectedBooking.queue_status || selectedBooking.status} />
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-[10px] text-slate-400 block">POSITION</span>
                  <strong className="text-blue-600 font-bold">
                    {selectedBooking.position ? `#${selectedBooking.position} in line` : 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  className="flex-1 py-2.5 text-xs font-bold bg-blue-600 text-white"
                  icon={Download}
                  onClick={() => handleDownloadPDF(selectedBooking)}
                >
                  Download PDF
                </Button>
                <Button
                  variant="outline"
                  className="py-2.5 px-4 text-xs font-semibold"
                  onClick={() => setSelectedBooking(null)}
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
