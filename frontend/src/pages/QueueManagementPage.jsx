import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ConfirmationDialog } from '../components/ui/ConfirmationDialog';
import { useToast } from '../components/ui/Toast';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  CheckCircle2,
  AlertOctagon,
  Plus,
  RefreshCw,
  Search
} from 'lucide-react';

export const QueueManagementPage = () => {
  const { showToast } = useToast();
  const [queues, setQueues] = useState([]);
  const [selectedQueue, setSelectedQueue] = useState(null);
  const [liveQueueData, setLiveQueueData] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  // Modals & Confirmation States
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyReason, setEmergencyReason] = useState('');
  const [skipConfirmModalOpen, setSkipConfirmModalOpen] = useState(false);
  const [tokenToSkip, setTokenToSkip] = useState(null);

  useEffect(() => {
    fetchQueues();
  }, [statusFilter]);

  const fetchQueues = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/queues?status=${statusFilter}&search=${search}`);
      if (res.data.success) {
        setQueues(res.data.data);
        if (res.data.data.length > 0 && !selectedQueue) {
          fetchLiveQueue(res.data.data[0].id);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchLiveQueue = async (qId) => {
    try {
      const res = await api.get(`/queues/live/${qId}`);
      if (res.data.success) {
        setSelectedQueue(res.data.data.queue);
        setLiveQueueData(res.data.data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleNextToken = async () => {
    if (!selectedQueue) return;
    try {
      const res = await api.post(`/queues/${selectedQueue.id}/next`);
      if (res.data.success) {
        if (showToast) showToast(res.data.message, 'success');
        fetchLiveQueue(selectedQueue.id);
      }
    } catch (e) {
      alert('Error calling next token');
    }
  };

  const handleToggleQueueStatus = async (qId, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    try {
      await api.put(`/queues/${qId}/status`, { status: nextStatus });
      if (showToast) showToast(`Queue status updated to ${nextStatus}`, 'info');
      fetchQueues();
      if (selectedQueue?.id === qId) {
        setSelectedQueue(prev => ({ ...prev, status: nextStatus }));
      }
    } catch (e) {
      alert('Failed to update status');
    }
  };

  const confirmSkipToken = (tokenId) => {
    setTokenToSkip(tokenId);
    setSkipConfirmModalOpen(true);
  };

  const handleSkipTokenSubmit = async () => {
    if (!tokenToSkip) return;
    try {
      await api.put(`/queues/tokens/${tokenToSkip}/skip`);
      if (showToast) showToast('Token skipped successfully', 'info');
      setSkipConfirmModalOpen(false);
      setTokenToSkip(null);
      fetchLiveQueue(selectedQueue.id);
    } catch (e) {
      alert('Error skipping token');
    }
  };

  const handleRecallToken = async (tokenId) => {
    try {
      await api.put(`/queues/tokens/${tokenId}/recall`);
      if (showToast) showToast('Token recalled to desk', 'success');
      fetchLiveQueue(selectedQueue.id);
    } catch (e) {
      alert('Error recalling token');
    }
  };

  const handleEmergencySubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/queues/emergency-override', {
        queueId: selectedQueue ? selectedQueue.id : 101,
        user_name: emergencyName,
        reason: emergencyReason
      });
      if (res.data.success) {
        if (showToast) showToast(`VIP Emergency Token Issued for ${emergencyName}`, 'success');
        setEmergencyModalOpen(false);
        setEmergencyName('');
        setEmergencyReason('');
        if (selectedQueue) fetchLiveQueue(selectedQueue.id);
      }
    } catch (e) {
      alert('Emergency insertion failed');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Queue Control Center</h1>
          <p className="text-xs text-slate-500">Operator counter management: call, recall, skip, and emergency priority controls.</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="danger"
            size="sm"
            icon={AlertOctagon}
            onClick={() => setEmergencyModalOpen(true)}
          >
            Emergency Priority
          </Button>
        </div>
      </div>

      {/* OPERATOR MAIN CONSOLE SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT 2 COLS: ACTIVE COUNTER CONTROLLER */}
        <div className="lg:col-span-2 space-y-6">
          {selectedQueue && liveQueueData ? (
            <Card padding="p-6" className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">COUNTER OPERATOR CONSOLE</span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedQueue.queue_name}</h2>
                </div>

                <div className="flex items-center gap-2">
                  <StatusBadge status={selectedQueue.status} />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleToggleQueueStatus(selectedQueue.id, selectedQueue.status)}
                  >
                    {selectedQueue.status === 'Active' ? 'Pause Queue' : 'Resume Queue'}
                  </Button>
                </div>
              </div>

              {/* SERVING BIG CONTROL BOARD */}
              <div className="bg-slate-900 text-white p-6 rounded-xl text-center space-y-3 shadow-sm border border-slate-800">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">NOW SERVING AT DESK</span>
                
                <div className="text-5xl font-black text-blue-400 tracking-wider">
                  {liveQueueData.servingToken ? liveQueueData.servingToken.token_number : 'NO ACTIVE TOKEN'}
                </div>

                <div className="text-xs font-semibold text-slate-300">
                  {liveQueueData.servingToken?.user_name || 'Counter Ready for Next Visitor'}
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-2">
                  <Button size="md" icon={Play} onClick={handleNextToken}>
                    Call Next Token
                  </Button>
                  {liveQueueData.servingToken && (
                    <>
                      <Button
                        variant="secondary"
                        size="md"
                        icon={SkipForward}
                        onClick={() => confirmSkipToken(liveQueueData.servingToken.id)}
                      >
                        Skip
                      </Button>
                      <Button
                        variant="secondary"
                        size="md"
                        icon={RotateCcw}
                        onClick={() => handleRecallToken(liveQueueData.servingToken.id)}
                      >
                        Recall
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* WAITING QUEUE LIST TABLE */}
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  Waiting Queue Line ({liveQueueData.waitingCount})
                </h3>

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/60 font-semibold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                        <th className="p-3">Pos</th>
                        <th className="p-3">Token #</th>
                        <th className="p-3">Visitor Name</th>
                        <th className="p-3">Est. Wait</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                      {liveQueueData.waitingTokens.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="p-3 font-bold text-slate-400">#{t.position}</td>
                          <td className="p-3 font-bold text-blue-600 dark:text-blue-400">{t.token_number}</td>
                          <td className="p-3 font-medium text-slate-900 dark:text-white">{t.user_name}</td>
                          <td className="p-3 text-amber-500 font-semibold">{t.est_wait} Mins</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => confirmSkipToken(t.id)}
                              className="text-amber-600 hover:underline font-semibold text-xs"
                            >
                              Skip
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </Card>
          ) : (
            <Card padding="p-8" className="text-center text-slate-500 text-xs">
              Select an active queue counter from the list to manage.
            </Card>
          )}
        </div>

        {/* RIGHT COL: QUEUE COUNTERS LIST */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Active Counters ({queues.length})</h3>
            <button onClick={fetchQueues} className="text-xs text-blue-600 hover:underline">
              Refresh
            </button>
          </div>

          <div className="space-y-2">
            {queues.map((q) => (
              <div
                key={q.id}
                onClick={() => fetchLiveQueue(q.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all space-y-1.5 ${
                  selectedQueue?.id === q.id
                    ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50/20 dark:bg-blue-950/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">{q.queue_name}</h4>
                  <StatusBadge status={q.status} />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Current Serving: <strong className="text-blue-600">#{q.current_token_number}</strong></span>
                  <span>Issued: {q.total_issued || 25}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Emergency Priority Confirmation Modal */}
      <Modal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        title="Emergency Priority VIP Override"
      >
        <form onSubmit={handleEmergencySubmit} className="space-y-4">
          <p className="text-xs text-slate-500">
            Emergency priority will place this visitor token at position #0 ahead of the normal waiting line.
          </p>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Patient / Visitor Full Name</label>
            <input
              required
              type="text"
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
              placeholder="e.g. Critical Patient John Doe"
              className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Override Justification Reason</label>
            <textarea
              required
              rows={3}
              value={emergencyReason}
              onChange={(e) => setEmergencyReason(e.target.value)}
              placeholder="Provide clinical or senior citizen priority reason..."
              className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800"
            ></textarea>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setEmergencyModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" type="submit">
              Confirm Emergency Ticket
            </Button>
          </div>
        </form>
      </Modal>

      {/* Skip Token Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={skipConfirmModalOpen}
        onClose={() => setSkipConfirmModalOpen(false)}
        onConfirm={handleSkipTokenSubmit}
        title="Skip Token Confirmation"
        message="Are you sure you want to mark this token as Skipped? The visitor will be moved out of the active serving slot."
        confirmText="Skip Token"
        variant="warning"
      />

    </div>
  );
};
