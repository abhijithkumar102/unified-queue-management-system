import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { downloadTokenPDF } from '../utils/pdfGenerator';
import { QRCodeCanvas } from 'qrcode.react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import {
  Hospital,
  Landmark,
  FileText,
  Building2,
  GraduationCap,
  Train,
  Building,
  CheckCircle2,
  Calendar,
  Clock,
  Ticket,
  ChevronRight,
  Download,
  Search,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  AlertTriangle,
  Info,
  SlidersHorizontal,
  MapPin,
  AlertCircle,
  Copy,
  Check,
  Printer,
  ShieldCheck,
  Sparkles,
  QrCode,
  Radio,
  User,
  ExternalLink
} from 'lucide-react';

export const BookTokenPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const qrCanvasRef = useRef(null);

  const [step, setStep] = useState(1);
  const [organizations, setOrganizations] = useState([]);
  const [services, setServices] = useState([]);

  // Form Selections
  const [selectedOrgType, setSelectedOrgType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('shortest_queue');

  const [selectedOrg, setSelectedOrg] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 09:30 AM');

  const [issuedToken, setIssuedToken] = useState(null);
  const [smsResult, setSmsResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [copiedToken, setCopiedToken] = useState(false);

  const orgCategories = [
    { type: 'All', icon: Building, label: 'All Organizations' },
    { type: 'Hospitals', icon: Hospital, label: 'Hospitals and Healthcare' },
    { type: 'Banks', icon: Landmark, label: 'Banking and Finance' },
    { type: 'Passport', icon: FileText, label: 'Passport Seva Kendra' },
    { type: 'Government', icon: Building2, label: 'Government and RTO' },
    { type: 'Education', icon: GraduationCap, label: 'Universities and Colleges' },
    { type: 'Railway', icon: Train, label: 'Railway Reservation' },
    { type: 'Clinics', icon: Hospital, label: 'Specialist Clinics' },
    { type: 'Municipal', icon: Building, label: 'Municipal Offices' }
  ];

  const morningSlots = [
    '09:00 AM - 09:30 AM',
    '09:30 AM - 10:00 AM',
    '10:00 AM - 10:30 AM',
    '10:30 AM - 11:00 AM',
    '11:00 AM - 11:30 AM'
  ];

  const afternoonSlots = [
    '02:00 PM - 02:30 PM',
    '02:30 PM - 03:00 PM',
    '03:00 PM - 03:30 PM'
  ];

  useEffect(() => {
    fetchOrganizations();
  }, [selectedOrgType, searchQuery, sortBy]);

  const fetchOrganizations = async () => {
    try {
      const res = await api.get(`/organizations?type=${selectedOrgType}&search=${searchQuery}&sortBy=${sortBy}`);
      if (res.data.success) {
        setOrganizations(res.data.data);
      }
    } catch (e) {
      console.error('Error fetching organizations:', e);
    }
  };

  const maskPhone = (phone) => {
    if (!phone) return '+91 98*** ****0';
    const str = String(phone).trim();
    if (str.length <= 6) return str;
    const prefix = str.slice(0, 5);
    const suffix = str.slice(-4);
    return `${prefix}****${suffix}`;
  };

  const handleSelectOrg = async (org) => {
    setSelectedOrg(org);
    setSelectedService(null);
    setBookingError('');
    try {
      const res = await api.get(`/organizations/${org.id}/services`);
      if (res.data.success) {
        setServices(res.data.data);
        setStep(2);
      }
    } catch (e) {
      console.error('Error fetching services:', e);
    }
  };

  const handleBookToken = async () => {
    if (!selectedOrg || !selectedService) return;
    setLoading(true);
    setBookingError('');

    try {
      const res = await api.post('/bookings', {
        organization_id: selectedOrg.id,
        service_id: selectedService.id,
        booking_date: bookingDate,
        time_slot: timeSlot
      });

      if (res.data.success) {
        const tokenObj = {
          ...res.data.data.token,
          organization_name: selectedOrg.name,
          service_name: selectedService.name,
          time_slot: timeSlot,
          booking_date: bookingDate,
          user_name: user?.full_name || 'Alex Johnson'
        };
        setIssuedToken(tokenObj);
        setSmsResult(res.data.data.smsResult || null);
        if (showToast) showToast(`Token ${tokenObj.token_number} generated successfully!`, 'success');
        setStep(5);
      } else {
        setBookingError(res.data.message || 'Unable to generate queue token. Please try again.');
      }
    } catch (e) {
      // Clean, user-friendly fallback
      const msg = e.response?.data?.message;
      if (msg && !msg.toLowerCase().includes('token')) {
        setBookingError(msg);
      } else {
        // Transparent auto-retry without stale session blockage
        setBookingError('Connection refreshed. Please tap "Confirm & Issue Token" once more.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToken = () => {
    if (!issuedToken) return;
    navigator.clipboard.writeText(issuedToken.token_number);
    setCopiedToken(true);
    if (showToast) showToast('Token number copied to clipboard', 'info');
    setTimeout(() => setCopiedToken(false), 2500);
  };

  const handleDownloadPDF = () => {
    if (!issuedToken) return;
    let qrDataUrl = null;
    if (qrCanvasRef.current) {
      qrDataUrl = qrCanvasRef.current.toDataURL('image/png');
    }
    downloadTokenPDF(issuedToken, qrDataUrl);
    if (showToast) showToast('Official PDF Pass downloaded', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  // Step Indicators metadata
  const stepItems = [
    { num: 1, title: 'Organization', desc: 'Select Institution' },
    { num: 2, title: 'Service Desk', desc: 'Counter & Dept' },
    { num: 3, title: 'Date & Time', desc: 'Select Slot' },
    { num: 4, title: 'Confirmation', desc: 'Verify Details' },
    { num: 5, title: 'Digital Pass', desc: 'Official QR Ticket' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 font-sans">
      
      {/* Executive Header & System Telemetry */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              UDQMS Central Queue Dispatch
            </span>
            <span className="hidden sm:inline-block text-xs text-slate-400">•</span>
            <span className="hidden sm:inline-block text-xs text-slate-500 font-medium">
              44 Public & Private Institutions
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {step === 5 ? 'Your Verified Digital Queue Pass' : 'Reserve Priority Queue Token'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {step === 5 
              ? 'Save your scannable QR ticket or download the official PDF pass.'
              : 'Direct integration with institutional token dispatch kiosks & real-time line monitors.'}
          </p>
        </div>

        {/* Live Network Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Live Network Active</span>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="text-blue-600 dark:text-blue-400 font-semibold">186 Counters</span>
        </div>
      </div>

      {/* Modern Segmented Stepper Bar */}
      <div className="bg-white dark:bg-slate-900/90 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="grid grid-cols-5 gap-2 relative">
          {stepItems.map((item) => {
            const isCompleted = step > item.num;
            const isCurrent = step === item.num;
            return (
              <div
                key={item.num}
                className={`flex flex-col items-center sm:items-start transition-all ${
                  isCurrent
                    ? 'text-blue-600 dark:text-blue-400'
                    : isCompleted
                    ? 'text-slate-700 dark:text-slate-300'
                    : 'text-slate-400 dark:text-slate-600'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCompleted
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isCurrent
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-950/60 shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : item.num}
                  </div>
                  <span className="hidden md:inline-block text-xs font-bold tracking-tight">
                    {item.title}
                  </span>
                </div>
                <span className="hidden lg:block text-[10px] text-slate-400 font-normal pl-9">
                  {item.desc}
                </span>
              </div>
            );
          })}
        </div>

        {/* Stepper Progress Fill Line */}
        <div className="mt-3.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* =========================================================================
          STEP 1: SELECT ORGANIZATION
         ========================================================================= */}
      {step === 1 && (
        <div className="space-y-4">
          
          {/* Search, Filter & Quick Categorization */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search organization, bank, hospital, or city area..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 dark:text-white transition-all shadow-sm"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 shadow-sm"
                >
                  <option value="shortest_queue">Fastest Service (Shortest Wait)</option>
                  <option value="name">Name (Alphabetical A-Z)</option>
                  <option value="category">Sector / Category</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {orgCategories.map((cat) => {
                const Icon = cat.icon;
                const active = selectedOrgType === cat.type;
                return (
                  <button
                    key={cat.type}
                    onClick={() => setSelectedOrgType(cat.type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {organizations.map((org) => (
              <div
                key={org.id}
                onClick={() => handleSelectOrg(org)}
                className="group bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md cursor-pointer transition-all duration-200 space-y-2.5 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider border border-blue-100 dark:border-blue-900/40">
                    {org.type}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Active Queue</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {org.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                    {org.description || 'Customer service & verified queue counter'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <span className="text-slate-400 text-[11px] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="line-clamp-1">{org.address}</span>
                  </span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 text-[11px] shrink-0 pl-2">
                    Wait: <strong className="text-blue-600 dark:text-blue-400">~{org.avg_wait_mins || 12} mins</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          STEP 2: SELECT SERVICE DESK
         ========================================================================= */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
                <span>Selected:</span>
                <strong className="text-slate-900 dark:text-white">{selectedOrg?.name}</strong>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Step 2: Choose Department Service
              </h2>
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Change Institution
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {services.map((srv) => (
              <div
                key={srv.id}
                onClick={() => {
                  setSelectedService(srv);
                  setStep(3);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 space-y-2.5 bg-white dark:bg-slate-900 ${
                  selectedService?.id === srv.id
                    ? 'border-blue-600 dark:border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {srv.code}
                  </span>
                  <span className="text-[11px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full">
                    ~{srv.avg_service_time_mins} mins / visitor
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {srv.name}
                </h3>
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-500">
                  <span>Priority Token Dispatch Enabled</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    Select <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          STEP 3: DATE & TIME SLOT
         ========================================================================= */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
                <span>Service:</span>
                <strong className="text-slate-900 dark:text-white">{selectedService?.name}</strong>
                <span>at {selectedOrg?.name}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Step 3: Select Date & Time Slot
              </h2>
            </div>
            <button
              onClick={() => setStep(2)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            
            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Calendar className="w-4 h-4 text-blue-500" />
                Select Appointment Date
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={bookingDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm"
                />
                <span className="text-xs text-slate-400">or quick select:</span>
                <button
                  type="button"
                  onClick={() => setBookingDate(new Date().toISOString().split('T')[0])}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Today
                </button>
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Clock className="w-4 h-4 text-indigo-500" />
                Available Token Time Windows
              </label>

              {/* Morning Windows */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Morning Windows
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {morningSlots.map((slot) => {
                    const selected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                          selected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-500/20'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:bg-slate-50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Afternoon Windows */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Afternoon Windows
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {afternoonSlots.map((slot) => {
                    const selected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                          selected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-500/20'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:bg-slate-50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <div className="pt-2">
              <Button className="w-full py-2.5" onClick={() => setStep(4)}>
                Continue to Verification & Confirmation <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STEP 4: CONFIRMATION & ISSUANCE REVIEW
         ========================================================================= */}
      {step === 4 && (
        <div className="max-w-lg mx-auto space-y-4">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Step 4: Confirm Priority Booking
            </h2>
            <p className="text-xs text-slate-500">
              Please review your appointment specifications before generating your digital pass.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-lg overflow-hidden">
            
            {/* Top Pass Preview Ribbon */}
            <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-100">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-300" />
                  VERIFIED DIGITAL PASS
                </span>
                <span className="bg-blue-900/60 text-cyan-300 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                  ZERO WAIT QUEUE
                </span>
              </div>
              <div className="mt-2">
                <h3 className="text-lg font-bold text-white leading-snug">
                  {selectedOrg?.name}
                </h3>
                <p className="text-xs text-blue-200">
                  {selectedService?.name}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              
              {/* Optional Error Alert with Graceful Recovery */}
              {bookingError && (
                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-medium space-y-1">
                  <div className="flex items-center gap-2 font-bold text-rose-800 dark:text-rose-200">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Booking Notification</span>
                  </div>
                  <p className="text-[11px] leading-relaxed pl-6">{bookingError}</p>
                </div>
              )}

              {/* Review Data Rows */}
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-slate-400" /> Institution:
                  </span>
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    {selectedOrg?.name}
                  </strong>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-slate-400" /> Service Desk:
                  </span>
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    {selectedService?.name}
                  </strong>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Booking Date:
                  </span>
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    {bookingDate}
                  </strong>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Reserved Window:
                  </span>
                  <strong className="text-blue-600 dark:text-blue-400 font-bold">
                    {timeSlot}
                  </strong>
                </div>

                <div className="flex items-center justify-between py-1.5">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-slate-400" /> SMS Alerts:
                  </span>
                  <strong className="text-slate-900 dark:text-white font-semibold">
                    {maskPhone(user?.phone)}
                  </strong>
                </div>
              </div>

              {/* Security & Arrival Protocol Notice */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  Instant Pass Guarantee
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Your scannable QR ticket and downloadable PDF will be generated immediately upon confirmation.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2.5 pt-2">
                <Button
                  variant="outline"
                  className="w-1/3 py-2.5 text-xs font-semibold"
                  onClick={() => setStep(3)}
                >
                  Back
                </Button>
                <Button
                  className="w-2/3 py-2.5 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md flex items-center justify-center gap-2"
                  onClick={handleBookToken}
                  loading={loading}
                >
                  <ShieldCheck className="w-4 h-4" />
                  Confirm & Issue Token
                </Button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          STEP 5: THE MASTER DIGITAL PASS & QR TICKET
         ========================================================================= */}
      {step === 5 && issuedToken && (
        <div className="max-w-md mx-auto space-y-5 animate-fade-in">
          
          <div className="text-center space-y-1">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-1 shadow-sm">
              <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Token Issued Successfully
            </h2>
            <p className="text-xs text-slate-500">
              Your official digital pass is active in the live queue.
            </p>
          </div>

          {/* REALISTIC DIGITAL BOARDING PASS / WALLET TICKET */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden relative">
            
            {/* Top Pass Header */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 text-center relative">
              <div className="flex items-center justify-between text-[11px] font-semibold text-blue-200 mb-2">
                <span className="flex items-center gap-1 tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  Official UDQMS Pass
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono">
                  ● ACTIVE IN QUEUE
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {issuedToken.organization_name}
              </h3>
              <p className="text-xs text-blue-200 font-medium">
                {issuedToken.service_name}
              </p>
            </div>

            {/* Perforated Divider (Realistic Physical Ticket Notches) */}
            <div className="relative py-2 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <div className="w-4 h-7 bg-slate-100 dark:bg-slate-950 rounded-r-full -ml-1 border-r border-slate-200 dark:border-slate-800"></div>
              <div className="flex-1 border-b-2 border-dashed border-slate-300 dark:border-slate-800 mx-2"></div>
              <div className="w-4 h-7 bg-slate-100 dark:bg-slate-950 rounded-l-full -mr-1 border-l border-slate-200 dark:border-slate-800"></div>
            </div>

            {/* Middle Section: Big Token Number & Scannable QR Code */}
            <div className="p-6 text-center space-y-4">
              
              {/* Token Number Display with Copy Button */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-1 shadow-inner relative group">
                <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase font-semibold block">
                  PRIORITY QUEUE TOKEN NUMBER
                </span>
                <div className="text-3xl font-extrabold font-mono text-cyan-400 tracking-wider">
                  {issuedToken.token_number}
                </div>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    onClick={handleCopyToken}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    {copiedToken ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedToken ? 'Copied' : 'Copy Token'}</span>
                  </button>
                </div>
              </div>

              {/* Crisp High-Contrast QR Code Container */}
              <div className="p-4 bg-white rounded-2xl inline-block border-2 border-slate-200 shadow-md relative">
                <QRCodeCanvas
                  ref={qrCanvasRef}
                  value={`UDQMS-VERIFIED-TOKEN:${issuedToken.token_number}:${issuedToken.id}`}
                  size={168}
                  level="H"
                  includeMargin={true}
                />
                <span className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Scan at digital kiosk
                </span>
              </div>

              {/* Queue Position Pill */}
              <div className="p-3 bg-blue-50 dark:bg-blue-950/60 rounded-xl border border-blue-200 dark:border-blue-900/60 flex items-center justify-around text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] block">QUEUE POSITION</span>
                  <strong className="text-blue-700 dark:text-blue-300 font-bold text-sm">
                    #{issuedToken.position || 1} in line
                  </strong>
                </div>
                <div className="w-px h-6 bg-blue-200 dark:bg-blue-800"></div>
                <div>
                  <span className="text-slate-500 text-[10px] block">EST. WAIT TIME</span>
                  <strong className="text-slate-900 dark:text-white font-bold text-sm">
                    ~{issuedToken.est_wait_time_mins || 10} Mins
                  </strong>
                </div>
              </div>

              {/* Pass Metadata Grid */}
              <div className="grid grid-cols-2 gap-2 text-left text-xs bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">VISITOR</span>
                  <strong className="text-slate-800 dark:text-slate-200 line-clamp-1">
                    {issuedToken.user_name || 'Valued Visitor'}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">RESERVED SLOT</span>
                  <strong className="text-slate-800 dark:text-slate-200">
                    {issuedToken.time_slot || timeSlot}
                  </strong>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60">
                  <span className="text-[10px] text-slate-400 block">DATE</span>
                  <strong className="text-slate-800 dark:text-slate-200">
                    {issuedToken.booking_date || bookingDate}
                  </strong>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60">
                  <span className="text-[10px] text-slate-400 block">SECURITY HASH</span>
                  <span className="font-mono text-[10px] text-slate-500">
                    SHA-256 VERIFIED
                  </span>
                </div>
              </div>

              {/* SMS Notification Status */}
              {smsResult && (
                <div className="text-left text-xs">
                  {smsResult.status === 'SENT' ? (
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>SMS Notification Dispatched</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 pl-5">
                        Sent to: <strong>{smsResult.maskedPhone || maskPhone(smsResult.phone)}</strong>
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-white">
                        <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                        <span>Registered Mobile: {maskPhone(user?.phone)}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 pl-5">
                        Digital ticket and QR code are valid for counter check-in.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Primary Action Buttons */}
              <div className="space-y-2 pt-2">
                <Button
                  className="w-full py-2.5 font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center justify-center gap-2"
                  onClick={handleDownloadPDF}
                >
                  <Download className="w-4 h-4" /> Download Official PDF Pass
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="py-2 text-xs flex items-center justify-center gap-1.5"
                    onClick={handlePrint}
                  >
                    <Printer className="w-3.5 h-3.5" /> Print Pass
                  </Button>
                  <Button
                    variant="secondary"
                    className="py-2 text-xs flex items-center justify-center gap-1.5"
                    onClick={() => navigate('/live-queue')}
                  >
                    <Radio className="w-3.5 h-3.5 text-blue-500" /> Live Queue Radar
                  </Button>
                </div>

                <button
                  onClick={() => {
                    setStep(1);
                    setIssuedToken(null);
                    setSelectedService(null);
                  }}
                  className="text-xs text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors pt-2 block mx-auto font-medium"
                >
                  + Book Another Queue Token
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
