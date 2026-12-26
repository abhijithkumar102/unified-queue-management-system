import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Clock,
  RefreshCw,
  Users,
  CheckCircle2,
  Radio,
  Building,
  Ticket,
  ChevronRight
} from 'lucide-react';

export const LiveQueuePage = () => {
  const { user } = useAuth();
  const [selectedQueueId, setSelectedQueueId] = useState(null);
  const [liveData, setLiveData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toLocaleTimeString());
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchLiveStatus = async () => {
    try {
      const url = selectedQueueId ? `/queues/live/${selectedQueueId}` : '/queues/live';
      const res = await api.get(url);
      if (res.data.success) {
        setLiveData(res.data.data);
        setLastSyncTime(new Date().toLocaleTimeString());
        if (!selectedQueueId && res.data.data.queue) {
          setSelectedQueueId(res.data.data.queue.id);
        }
      }
    } catch (e) {
      console.error('Error fetching live queue:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveStatus();
  }, [selectedQueueId]);

  // Real-time synchronization polling every 3.5 seconds without fake shifting
  useEffect(() => {
    let timer = null;
    if (autoRefresh) {
      timer = setInterval(() => {
        fetchLiveStatus();
      }, 3500);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [autoRefresh, selectedQueueId]);

  const queue = liveData?.queue || null;
  const servingToken = liveData?.servingToken || null;
  const waitingTokens = liveData?.waitingTokens || [];
  const recentCompleted = liveData?.recentCompleted || [];
  const allQueues = liveData?.allQueues || [];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Live Line Telemetry Active
            </span>
            <span className="text-xs text-slate-400">• Last Synced: {lastSyncTime}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Live Queue Monitor
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time public display for active token calls, counter movements, and line standing.
          </p>
        </div>

        {/* Queue Selector & Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Queue:</span>
            <select
              value={selectedQueueId || ''}
              onChange={(e) => setSelectedQueueId(parseInt(e.target.value))}
              className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 focus:outline-none focus:border-blue-500 shadow-xs"
            >
              {allQueues.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.queue_name} ({q.waiting_count} waiting)
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
              autoRefresh
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-800'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-pulse text-emerald-600' : 'text-slate-400'}`} />
            {autoRefresh ? 'Auto Sync' : 'Paused'}
          </button>

          <button
            onClick={fetchLiveStatus}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Currently Serving Hero Card */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-blue-900/60 text-cyan-300 border border-blue-400/30 text-[10px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              NOW SERVING AT COUNTER
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-2">
              {queue?.queue_name || 'Department Service Desk'}
            </h2>
            <p className="text-xs text-blue-100">
              Please proceed immediately to the counter desk when your token is called.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-8 py-5 rounded-2xl border border-white/20 text-center min-w-[220px]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-blue-200 block mb-1">
              ACTIVE TOKEN NUMBER
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold font-mono text-cyan-300 tracking-wider">
              {servingToken ? servingToken.token_number : '---'}
            </div>
            <span className="text-xs text-blue-100 font-semibold mt-1 block">
              {servingToken ? (servingToken.user_name || 'Active Citizen') : 'Counter Idle'}
            </span>
          </div>
        </div>

        {/* Key Counter Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 mt-6 border-t border-white/10 text-xs">
          <div>
            <span className="text-blue-200 text-[11px] block">Currently Serving:</span>
            <strong className="text-white text-sm font-bold">{servingToken?.token_number || 'None'}</strong>
          </div>
          <div>
            <span className="text-blue-200 text-[11px] block">Waiting in Line:</span>
            <strong className="text-white text-sm font-bold">{waitingTokens.length} Citizens</strong>
          </div>
          <div>
            <span className="text-blue-200 text-[11px] block">Estimated Average Service:</span>
            <strong className="text-white text-sm font-bold">~{queue?.avg_wait_time || 10} Mins / Person</strong>
          </div>
          <div>
            <span className="text-blue-200 text-[11px] block">Counter Status:</span>
            <strong className="text-cyan-300 text-sm font-bold">ACTIVE & SERVING</strong>
          </div>
        </div>
      </div>

      {/* Waiting Tokens Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden space-y-0">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Waiting Queue Sequence
            </h2>
            <p className="text-xs text-slate-500">Live order of incoming tickets scheduled for this counter</p>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
            {waitingTokens.length} In Line
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Queue Position</th>
                <th className="p-4">Token Number</th>
                <th className="p-4">Organization</th>
                <th className="p-4">Service Counter</th>
                <th className="p-4">Estimated Waiting Time</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {waitingTokens.length > 0 ? (
                waitingTokens.map((t, idx) => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">
                      <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold inline-flex items-center justify-center">
                        #{t.position || idx + 1}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                      {t.token_number}
                    </td>
                    <td className="p-4 font-semibold text-slate-900 dark:text-white">
                      {t.organization_name || queue?.queue_name}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">
                      {t.service_name || 'Standard Counter Desk'}
                    </td>
                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">
                      ~{t.est_wait_time_mins || (idx + 1) * 10} Minutes
                    </td>
                    <td className="p-4">
                      <StatusBadge status={t.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 text-xs">
                    No waiting visitors in this queue. All tokens processed.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recently Completed Tokens Bar */}
      {recentCompleted.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Recently Processed Tokens
          </h3>
          <div className="flex flex-wrap gap-2">
            {recentCompleted.map((t) => (
              <div
                key={t.id}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center gap-2 text-xs"
              >
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{t.token_number}</span>
                <StatusBadge status={t.status} className="text-[10px] py-0 px-2" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
