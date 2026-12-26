import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Sliders,
  PhoneCall,
  Play,
  CheckCircle2,
  SkipForward,
  Clock,
  Users,
  RefreshCw,
  AlertCircle,
  Building,
  UserCheck
} from 'lucide-react';

export const StaffDashboard = () => {
  const { user } = useAuth();
  const [counterData, setCounterData] = useState(null);
  const [selectedQueueId, setSelectedQueueId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStaffCounter();
  }, [selectedQueueId]);

  const fetchStaffCounter = async () => {
    setLoading(true);
    try {
      const url = selectedQueueId
        ? `/queues/staff/counter?queue_id=${selectedQueueId}`
        : '/queues/staff/counter';
      const res = await api.get(url);
      if (res.data.success) {
        setCounterData(res.data.data);
        if (!selectedQueueId && res.data.data.queue) {
          setSelectedQueueId(res.data.data.queue.id);
        }
      }
    } catch (e) {
      console.error('Error fetching staff counter:', e);
    } finally {
      setLoading(false);
    }
  };

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3500);
  };

  const handleCallNext = async () => {
    if (!counterData?.queue?.id) return;
    setActionLoading(true);
    try {
      const res = await api.post(`/queues/call-next/${counterData.queue.id}`);
      if (res.data.success) {
        notify(res.data.message);
        fetchStaffCounter();
      }
    } catch (e) {
      alert('Unable to call next token.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleStartServing = async (tokenId) => {
    if (!tokenId) return;
    setActionLoading(true);
    try {
      const res = await api.put(`/queues/tokens/${tokenId}/start`);
      if (res.data.success) {
        notify(res.data.message);
        fetchStaffCounter();
      }
    } catch (e) {
      alert('Unable to start serving token.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCompleteToken = async (tokenId) => {
    if (!tokenId) return;
    setActionLoading(true);
    try {
      const res = await api.put(`/queues/tokens/${tokenId}/complete`);
      if (res.data.success) {
        notify(res.data.message);
        fetchStaffCounter();
      }
    } catch (e) {
      alert('Unable to complete token.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleSkipToken = async (tokenId) => {
    if (!tokenId) return;
    if (!window.confirm('Mark this visitor as No-Show / Skipped?')) return;
    setActionLoading(true);
    try {
      const res = await api.put(`/queues/tokens/${tokenId}/skip`);
      if (res.data.success) {
        notify(res.data.message);
        fetchStaffCounter();
      }
    } catch (e) {
      alert('Unable to skip token.');
    } finally {
      setActionLoading(false);
    }
  };

  const currentToken = counterData?.currentToken || null;
  const nextToken = counterData?.nextToken || null;
  const waitingQueue = counterData?.waitingQueue || [];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Counter Operator Active</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Staff Counter Console
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your service desk line, process arriving citizens, and update queue states in real time.
          </p>
        </div>

        {/* Counter Queue Selector */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Desk:</span>
            <select
              value={selectedQueueId || ''}
              onChange={(e) => setSelectedQueueId(parseInt(e.target.value))}
              className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 focus:outline-none focus:border-blue-500"
            >
              {counterData?.availableQueues?.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={fetchStaffCounter}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Action Notification Banner */}
      {message && (
        <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-800 dark:text-blue-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Main Counter Workspace (Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Assigned Counter & Current Token (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Current Serving Token Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Active Service Desk
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Currently Serving Token
                </h2>
              </div>
              {currentToken && <StatusBadge status={currentToken.status} />}
            </div>

            {currentToken ? (
              <div className="space-y-5">
                <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 text-center space-y-2">
                  <span className="text-xs font-mono font-semibold uppercase text-slate-500">
                    Visitor Ticket Number
                  </span>
                  <div className="text-4xl font-extrabold font-mono text-blue-600 dark:text-blue-400 tracking-wider">
                    {currentToken.token_number}
                  </div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {currentToken.user_name || 'Registered Citizen'}
                  </div>
                  <p className="text-xs text-slate-500">
                    Service: {currentToken.service_name} • {currentToken.organization_name}
                  </p>
                </div>

                {/* Operator Actions for Current Token */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  
                  {/* Call Next */}
                  <Button
                    onClick={handleCallNext}
                    disabled={actionLoading}
                    className="py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs"
                    icon={PhoneCall}
                  >
                    Call Next
                  </Button>

                  {/* Start Serving */}
                  <Button
                    onClick={() => handleStartServing(currentToken.id)}
                    disabled={actionLoading || currentToken.status === 'Serving'}
                    variant="outline"
                    className="py-2.5 text-xs font-semibold rounded-xl"
                    icon={Play}
                  >
                    Start Serving
                  </Button>

                  {/* Complete Token */}
                  <Button
                    onClick={() => handleCompleteToken(currentToken.id)}
                    disabled={actionLoading}
                    className="py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs"
                    icon={CheckCircle2}
                  >
                    Complete
                  </Button>

                  {/* Skip / No-Show */}
                  <Button
                    onClick={() => handleSkipToken(currentToken.id)}
                    disabled={actionLoading}
                    variant="danger"
                    className="py-2.5 text-xs font-bold rounded-xl shadow-xs"
                    icon={SkipForward}
                  >
                    Skip Token
                  </Button>

                </div>
              </div>
            ) : (
              <div className="py-12 text-center space-y-4">
                <Clock className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                    No Visitor Currently at Counter
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
                    Your counter is idle. Tap Call Next to summon the first visitor in line.
                  </p>
                </div>
                <Button
                  onClick={handleCallNext}
                  disabled={actionLoading || waitingQueue.length === 0}
                  className="py-2.5 px-6 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs"
                  icon={PhoneCall}
                >
                  Call Next Visitor
                </Button>
              </div>
            )}
          </div>

          {/* Next Token in Line Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Next In Line
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                {nextToken ? `${nextToken.token_number} — ${nextToken.user_name || 'Visitor'}` : 'No upcoming tokens'}
              </h3>
              <p className="text-xs text-slate-500">
                {nextToken ? `Estimated arrival: ~${nextToken.est_wait_time_mins || 10} mins` : 'Queue currently empty'}
              </p>
            </div>

            {nextToken && (
              <Button
                size="sm"
                className="bg-blue-600 text-white font-bold"
                icon={PhoneCall}
                onClick={handleCallNext}
                disabled={actionLoading}
              >
                Call to Desk
              </Button>
            )}
          </div>

        </div>

        {/* Right Column: Waiting Queue List (1 col) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Line Standing
              </span>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Waiting Queue ({waitingQueue.length})
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {waitingQueue.length} Waiting
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 max-h-[460px] pr-1">
            {waitingQueue.length > 0 ? (
              waitingQueue.map((t, idx) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <strong className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                        {t.token_number}
                      </strong>
                    </div>
                    <p className="text-[11px] text-slate-500 pl-7">
                      {t.user_name || 'Citizen'}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Est. Wait</span>
                    <strong className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                      ~{t.est_wait_time_mins || (idx + 1) * 10}m
                    </strong>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                All waiting visitors have been called.
              </div>
            )}
          </div>

          {/* Quick Counter Summary Footer */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 flex justify-between">
            <span>Served Today: <strong className="text-slate-900 dark:text-white">{counterData?.stats?.totalServedToday || 0}</strong></span>
            <span>Skipped: <strong className="text-slate-900 dark:text-white">{counterData?.stats?.totalSkipped || 0}</strong></span>
          </div>
        </div>

      </div>

    </div>
  );
};
