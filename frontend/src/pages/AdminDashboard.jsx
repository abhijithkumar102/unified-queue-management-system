import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { StatusBadge, RoleBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Users,
  Building,
  Sliders,
  Ticket,
  Clock,
  CheckCircle2,
  Search,
  Filter,
  Plus,
  Trash2,
  RefreshCw,
  MapPin,
  Briefcase,
  UserCheck,
  ShieldCheck,
  X
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrganizations: 0,
    totalCounters: 0,
    totalBookings: 0,
    waitingTokens: 0,
    completedTokens: 0
  });
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Module Data States
  const [usersList, setUsersList] = useState([]);
  const [orgsList, setOrgsList] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [countersList, setCountersList] = useState([]);
  const [bookingsList, setBookingsList] = useState([]);
  const [staffList, setStaffList] = useState([]);

  // Modal State for Adding User / Org
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('password123');
  const [newUserRole, setNewUserRole] = useState('user');
  const [newUserPhone, setNewUserPhone] = useState('+91 98000 00000');

  useEffect(() => {
    fetchStats();
    loadModuleData(activeTab);
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/dashboard-stats');
      if (res.data.success) {
        setStats(res.data.stats);
      }
    } catch (e) {
      console.error('Error fetching admin stats:', e);
    }
  };

  const loadModuleData = async (tab) => {
    setLoading(true);
    try {
      if (tab === 'users') {
        const res = await api.get('/admin/users');
        if (res.data.success) setUsersList(res.data.data);
      } else if (tab === 'organizations' || tab === 'branches') {
        const res = await api.get('/admin/organizations');
        if (res.data.success) setOrgsList(res.data.data);
      } else if (tab === 'services') {
        const res = await api.get('/admin/services');
        if (res.data.success) setServicesList(res.data.data);
      } else if (tab === 'counters') {
        const res = await api.get('/admin/counters');
        if (res.data.success) setCountersList(res.data.data);
      } else if (tab === 'staff') {
        const res = await api.get('/admin/staff');
        if (res.data.success) setStaffList(res.data.data);
      } else if (tab === 'bookings') {
        const res = await api.get('/admin/bookings');
        if (res.data.success) setBookingsList(res.data.data);
      }
    } catch (e) {
      console.error('Error loading module data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/users', {
        full_name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole,
        phone: newUserPhone
      });
      if (res.data.success) {
        setShowAddUserModal(false);
        setNewUserName('');
        setNewUserEmail('');
        loadModuleData('users');
        fetchStats();
      }
    } catch (e) {
      alert(e.response?.data?.message || 'Error creating user.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      loadModuleData('users');
      fetchStats();
    } catch (e) {
      alert('Failed to delete user.');
    }
  };

  const handleToggleQueueStatus = async (queueId, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    try {
      await api.put(`/queues/${queueId}/status`, { status: nextStatus });
      loadModuleData('counters');
    } catch (e) {
      alert('Unable to toggle counter status.');
    }
  };

  const adminTabs = [
    { id: 'users', label: 'User Management' },
    { id: 'organizations', label: 'Organization Management' },
    { id: 'branches', label: 'Branch Management' },
    { id: 'services', label: 'Service Management' },
    { id: 'counters', label: 'Counter Management' },
    { id: 'staff', label: 'Staff Management' },
    { id: 'bookings', label: 'Booking Management' }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Administrator Console
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            System configuration, user roles, institutional branches, and centralized queue supervision.
          </p>
        </div>

        <button
          onClick={() => {
            fetchStats();
            loadModuleData(activeTab);
          }}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 transition-colors"
          title="Refresh statistics"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* 6 Key Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        
        {/* Total Users */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Users</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalUsers}
          </div>
        </div>

        {/* Total Organizations */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Organizations</span>
            <Building className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalOrganizations}
          </div>
        </div>

        {/* Total Counters */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Counters</span>
            <Sliders className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalCounters}
          </div>
        </div>

        {/* Total Bookings */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Bookings</span>
            <Ticket className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.totalBookings}
          </div>
        </div>

        {/* Waiting Tokens */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Waiting</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
            {stats.waitingTokens}
          </div>
        </div>

        {/* Completed Tokens */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.completedTokens}
          </div>
        </div>

      </div>

      {/* Module Selector Navigation Tabs */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 dark:border-slate-800 pb-2 scrollbar-none">
        {adminTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSearchQuery('');
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search & Actions Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${adminTabs.find(t => t.id === activeTab)?.label}...`}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        {activeTab === 'users' && (
          <Button
            size="sm"
            className="bg-blue-600 text-white font-bold w-full sm:w-auto"
            icon={Plus}
            onClick={() => setShowAddUserModal(true)}
          >
            Add New User
          </Button>
        )}
      </div>

      {/* MODULE 1: USER MANAGEMENT TABLE */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">User ID</th>
                  <th className="p-4">Full Name</th>
                  <th className="p-4">Email Address</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usersList
                  .filter(u =>
                    u.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    u.email.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono font-bold text-slate-500">#{u.id}</td>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white">{u.full_name}</td>
                      <td className="p-4 text-slate-500">{u.email}</td>
                      <td className="p-4"><RoleBadge role={u.role} /></td>
                      <td className="p-4 font-mono text-slate-500">{u.phone}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                          Active
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {u.role !== 'admin' && (
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="text-rose-600 hover:text-rose-800 p-1"
                            title="Remove user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 2: ORGANIZATION MANAGEMENT TABLE */}
      {activeTab === 'organizations' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Organization Name</th>
                  <th className="p-4">Sector Type</th>
                  <th className="p-4">Address / Campus</th>
                  <th className="p-4">Waiting Load</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {orgsList
                  .filter(o =>
                    o.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    o.type.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((org) => (
                    <tr key={org.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono font-bold text-slate-500">#{org.id}</td>
                      <td className="p-4 font-bold text-slate-900 dark:text-white">{org.name}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-semibold">
                          {org.type}
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">{org.address}</td>
                      <td className="p-4 font-bold text-blue-600">{org.active_waiting || 0} waiting</td>
                      <td className="p-4"><StatusBadge status={org.status || 'Active'} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 3: BRANCH MANAGEMENT TABLE */}
      {activeTab === 'branches' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Branch Code</th>
                  <th className="p-4">Institution Name</th>
                  <th className="p-4">Location Campus</th>
                  <th className="p-4">Average Wait</th>
                  <th className="p-4">Operational Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {orgsList.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-mono font-bold text-blue-600">BR-{String(b.id).padStart(3, '0')}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{b.name}</td>
                    <td className="p-4 text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {b.address}
                    </td>
                    <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">~{b.avg_wait_mins || 10} Mins</td>
                    <td className="p-4"><StatusBadge status="Active" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 4: SERVICE MANAGEMENT TABLE */}
      {activeTab === 'services' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Service Code</th>
                  <th className="p-4">Service Name</th>
                  <th className="p-4">Organization</th>
                  <th className="p-4">Avg Duration</th>
                  <th className="p-4">Queue Capacity</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {servicesList
                  .filter(s =>
                    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    s.code.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((srv) => (
                    <tr key={srv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono font-bold text-blue-600">{srv.code}</td>
                      <td className="p-4 font-bold text-slate-900 dark:text-white">{srv.name}</td>
                      <td className="p-4 text-slate-500">{srv.organization_name}</td>
                      <td className="p-4 font-semibold text-slate-700 dark:text-slate-300">{srv.avg_service_time_mins} Mins / visitor</td>
                      <td className="p-4 text-slate-500">100 / Day</td>
                      <td className="p-4"><StatusBadge status={srv.status || 'Active'} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 5: COUNTER MANAGEMENT TABLE */}
      {activeTab === 'counters' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Counter Desk</th>
                  <th className="p-4">Associated Service</th>
                  <th className="p-4">Organization</th>
                  <th className="p-4">Max Capacity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {countersList.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{c.queue_name}</td>
                    <td className="p-4 text-slate-500">{c.service_name}</td>
                    <td className="p-4 text-slate-500">{c.organization_name}</td>
                    <td className="p-4 font-mono text-slate-500">{c.max_daily_capacity || 100} / Day</td>
                    <td className="p-4"><StatusBadge status={c.status} /></td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleToggleQueueStatus(c.id, c.status)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          c.status === 'Active' ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                      >
                        {c.status === 'Active' ? 'Pause Counter' : 'Resume Counter'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 6: STAFF MANAGEMENT TABLE */}
      {activeTab === 'staff' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-semibold tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Staff ID</th>
                  <th className="p-4">Staff Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role Assignment</th>
                  <th className="p-4">Assigned Desk</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {staffList.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-mono font-bold text-slate-500">STF-{st.id}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{st.full_name}</td>
                    <td className="p-4 text-slate-500">{st.email}</td>
                    <td className="p-4"><RoleBadge role={st.role} /></td>
                    <td className="p-4 font-semibold text-blue-600">Counter Desk 01 (Central)</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                        Online
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 7: BOOKING MANAGEMENT TABLE */}
      {activeTab === 'bookings' && (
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
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookingsList
                  .filter(b =>
                    b.token_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    b.organization_name.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono font-bold text-blue-600">{b.token_number}</td>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white">{b.organization_name}</td>
                      <td className="p-4 text-slate-500">{b.service_name}</td>
                      <td className="p-4 text-slate-500">{b.booking_date}</td>
                      <td className="p-4 font-medium text-slate-800 dark:text-slate-200">{b.time_slot}</td>
                      <td className="p-4"><StatusBadge status={b.status} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs font-sans">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Create New User Account</h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="rahul@udqms.org"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Password</label>
                <input
                  type="password"
                  required
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Role</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="user">Citizen User</option>
                  <option value="operator">Staff Operator</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1 bg-blue-600 text-white font-bold py-2.5">
                  Save User
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAddUserModal(false)} className="py-2.5 px-4">
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
