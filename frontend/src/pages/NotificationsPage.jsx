import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';
import { Bell, Smartphone, CheckCircle2, AlertTriangle, Check, MessageSquare } from 'lucide-react';

export const NotificationsPage = () => {
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notifications');
      if (res.data.success) {
        setNotifications(res.data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: 1 } : n));
      if (showToast) showToast('Notification marked as read', 'info');
    } catch (e) {
      console.error(e);
    }
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
    if (showToast) showToast('All notifications marked as read', 'success');
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notification History</h1>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">Live queue alerts, SMS booking notifications, and turn updates.</p>
        </div>

        {unreadCount > 0 && (
          <Button variant="outline" size="sm" icon={Check} onClick={markAllRead}>
            Mark All as Read
          </Button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            padding="p-4"
            className={`transition-colors cursor-pointer ${
              notif.is_read ? 'opacity-70 bg-white dark:bg-slate-900' : 'bg-blue-50/30 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900'
            }`}
            onClick={() => markRead(notif.id)}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg shrink-0 ${
                  notif.channel === 'SMS' ? 'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400' :
                  notif.type === 'alert' ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400' :
                  'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
                }`}>
                  {notif.channel === 'SMS' ? <Smartphone className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">{notif.title}</h4>
                    {notif.channel && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {notif.channel}
                      </span>
                    )}
                    {notif.status && (
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        notif.status === 'SENT' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                        notif.status === 'DEMO_LOGGED' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                        'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}>
                        {notif.status}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-mono text-[11px] whitespace-pre-wrap">{notif.message}</p>
                  <span className="text-[10px] text-slate-400 block pt-1">
                    {new Date(notif.created_at).toLocaleString()} {notif.phone_number ? `• To: ${notif.phone_number}` : ''}
                  </span>
                </div>
              </div>

              {!notif.is_read && (
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1" title="Unread"></span>
              )}
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
};
