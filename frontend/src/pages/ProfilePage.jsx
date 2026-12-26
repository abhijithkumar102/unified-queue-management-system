import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RoleBadge } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';
import { User, Mail, Phone, Lock, Save, Camera, CheckCircle2 } from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(user?.full_name || 'Alex Johnson');
  const [phone, setPhone] = useState(user?.phone || '+1 800-555-0311');
  const [email] = useState(user?.email || 'user@udqms.org');
  const [avatar, setAvatar] = useState(user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');
  
  const [password, setPassword] = useState('');
  const [smsNotif, setSmsNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [loading, setLoading] = useState(false);

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/profile', { full_name: fullName, phone, avatar });
      if (res.data.success) {
        updateUserProfile({ full_name: fullName, phone, avatar });
        if (showToast) showToast('Profile settings updated successfully!', 'success');
      }
    } catch (e) {
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Account & Profile Settings</h1>
        <p className="text-xs text-slate-500">Manage your personal profile, phone number, and alert preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Avatar & Role Card */}
        <Card padding="p-6" className="text-center space-y-4">
          <div className="relative inline-block">
            <img src={avatar} alt="Avatar" className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-blue-500" />
            <span className="absolute bottom-0 right-0 p-1 rounded-full bg-blue-600 text-white">
              <Camera className="w-3 h-3" />
            </span>
          </div>

          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{fullName}</h3>
            <div className="mt-1">
              <RoleBadge role={user?.role} />
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <span className="text-[11px] font-bold text-slate-400 block uppercase">Preset Avatars</span>
            <div className="flex justify-center gap-2">
              {avatars.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Preset"
                  onClick={() => setAvatar(img)}
                  className={`w-7 h-7 rounded-full object-cover cursor-pointer transition-transform ${
                    avatar === img ? 'ring-2 ring-blue-500 scale-110' : 'opacity-60'
                  }`}
                />
              ))}
            </div>
          </div>
        </Card>

        {/* Right 2 COLS: Profile Form */}
        <Card padding="p-6" className="md:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address (Read-only)</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  disabled
                  type="email"
                  value={email}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Mobile Phone (SMS Notifications)</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  required
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="pt-2 space-y-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Alert Preferences</span>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Receive SMS Queue Turn Alerts</span>
                <input
                  type="checkbox"
                  checked={smsNotif}
                  onChange={(e) => setSmsNotif(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Receive Email Booking Confirmations</span>
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </div>
            </div>

            <Button type="submit" className="w-full" icon={Save} loading={loading}>
              Save Profile Settings
            </Button>

          </form>
        </Card>

      </div>

    </div>
  );
};
