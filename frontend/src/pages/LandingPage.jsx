import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ticket,
  Clock,
  Hospital,
  Landmark,
  FileText,
  Building2,
  GraduationCap,
  Train,
  Stethoscope,
  Building,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Search
} from 'lucide-react';

export const LandingPage = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const orgs = [
    { name: 'Hospitals & Healthcare', icon: Hospital, desc: 'Outpatient consultation, diagnostic labs, emergency desk tokens', type: 'Hospital' },
    { name: 'Banking & Finance', icon: Landmark, desc: 'Cash counters, foreign exchange, loan verification desk', type: 'Bank' },
    { name: 'Passport Seva Kendra', icon: FileText, desc: 'Fresh passport verification, renewal, biometric capture', type: 'Passport Office' },
    { name: 'Government & RTO', icon: Building2, desc: 'Driving license renewal, vehicle registration, permits', type: 'Government Office' },
    { name: 'Universities & Colleges', icon: GraduationCap, desc: 'Admissions counter, fee payments, degree transcripts', type: 'College' },
    { name: 'Railway Reservation', icon: Train, desc: 'Ticket booking counters, inquiry, refund desk', type: 'Railway' },
    { name: 'Specialist Clinics', icon: Stethoscope, desc: 'Doctor appointment queue, dental, eye care centers', type: 'Clinic' },
    { name: 'Municipal Offices', icon: Building, desc: 'Property tax, birth/death certificates, civic services', type: 'Municipality' },
  ];

  const steps = [
    { step: '1', title: 'Select Organization', desc: 'Choose your desired hospital, bank, RTO, or government center.' },
    { step: '2', title: 'Choose Counter & Slot', desc: 'Pick the specific service desk and convenient time slot.' },
    { step: '3', title: 'Get Digital Token', desc: 'Receive your live queue token with QR code and downloadable PDF.' },
    { step: '4', title: 'Track & Attend', desc: 'Monitor your live position online and arrive right when called.' }
  ];

  const faqs = [
    { q: 'How does digital queue token booking work?', a: 'Users select an organization and department, pick an available time slot, and receive a digital token ticket. The system provides real-time position updates so you arrive when your turn comes.' },
    { q: 'Can I monitor the queue position without visiting the counter?', a: 'Yes. The Live Queue page displays real-time counter updates, showing current serving numbers and estimated waiting times.' },
    { q: 'What format are the issued tokens provided in?', a: 'Every booking generates a digital token with a unique QR code and a 1-click downloadable PDF ticket suitable for mobile or print verification.' },
    { q: 'Is registration required to book a token?', a: 'Yes, a quick free account is required to generate tokens and enable SMS/email status notifications.' }
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-blue-600" /> Digital Queue Management Platform
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Book Digital Queue Tokens Online. <br className="hidden sm:inline" />
            <span className="text-blue-600 dark:text-blue-400">Reduce Physical Waiting Time.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Unified Digital Queue Management System (UDQMS) allows citizens to schedule tokens, monitor live counter progression, and receive turn notifications across hospitals, banks, and public offices.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              to="/book-token"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              Book Queue Token
            </Link>

            <Link
              to="/live-queue"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Clock className="w-4 h-4 text-slate-500" />
              Live Queue Tracker
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 pt-6 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> QR Code & PDF Tickets</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Real-Time Counter Sync</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Multi-Role Operator Console</span>
          </div>

        </div>
      </section>

      {/* SUPPORTED ORGANIZATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Supported Organizations</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Select a category to schedule your queue token.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {orgs.map((o, idx) => {
            const Icon = o.icon;
            return (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{o.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{o.desc}</p>
                </div>
                <Link
                  to="/book-token"
                  className="inline-flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:underline pt-1"
                >
                  Book Token <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-100/70 dark:bg-slate-900/60 py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">How The System Works</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">Four simple steps to manage your visits efficiently.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  {st.step}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-base">{st.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Common questions about online digital queue booking.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-4 text-left font-semibold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
