const { memoryDb } = require('../config/db');
const bcrypt = require('bcryptjs');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = memoryDb.users.length;
    const totalOrganizations = memoryDb.organizations.length;
    const totalCounters = memoryDb.queues.length;
    const totalBookings = memoryDb.bookings.length;
    const waitingTokens = memoryDb.tokens.filter(t => t.status === 'Waiting').length;
    const completedTokens = memoryDb.tokens.filter(t => t.status === 'Completed').length;

    return res.json({
      success: true,
      stats: {
        totalUsers,
        totalOrganizations,
        totalCounters,
        totalBookings,
        waitingTokens,
        completedTokens
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// USER MANAGEMENT
const getUsers = async (req, res) => {
  try {
    const list = memoryDb.users.map(u => ({
      id: u.id,
      full_name: u.full_name,
      email: u.email,
      role: u.role,
      phone: u.phone,
      is_verified: u.is_verified,
      created_at: u.created_at
    }));
    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { full_name, email, password, role, phone } = req.body;
    if (!full_name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (memoryDb.users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return res.status(400).json({ success: false, message: 'User with this email already exists.' });
    }

    const newUser = {
      id: memoryDb.users.length + 1,
      full_name: full_name.trim(),
      email: cleanEmail,
      password_hash: await bcrypt.hash(password, 10),
      role: role || 'user',
      phone: phone || '+91 98000 00000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      is_verified: 1,
      created_at: new Date().toISOString()
    };
    memoryDb.users.push(newUser);

    return res.status(201).json({ success: true, message: 'User created successfully.', data: newUser });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { userId } = req.params;
    const { role } = req.body;
    const user = memoryDb.users.find(u => u.id === parseInt(userId));
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    user.role = role;
    return res.json({ success: true, message: `User role updated to ${role}.`, data: user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const index = memoryDb.users.findIndex(u => u.id === parseInt(userId));
    if (index === -1) return res.status(404).json({ success: false, message: 'User not found.' });

    memoryDb.users.splice(index, 1);
    return res.json({ success: true, message: 'User removed successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ORGANIZATIONS MANAGEMENT
const getAllOrganizations = async (req, res) => {
  try {
    return res.json({ success: true, count: memoryDb.organizations.length, data: memoryDb.organizations });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createOrganization = async (req, res) => {
  try {
    const { name, type, description, address } = req.body;
    if (!name || !type) return res.status(400).json({ success: false, message: 'Name and sector type required.' });

    const newOrg = {
      id: memoryDb.organizations.length + 1,
      name,
      type,
      description: description || 'Public service counter',
      address: address || 'Main City Central Campus',
      active_waiting: 0,
      avg_wait_mins: 10,
      status: 'Active'
    };
    memoryDb.organizations.push(newOrg);
    return res.status(201).json({ success: true, message: 'Organization created successfully.', data: newOrg });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// SERVICES & COUNTERS MANAGEMENT
const getAllServices = async (req, res) => {
  try {
    const enriched = memoryDb.services.map(s => {
      const org = memoryDb.organizations.find(o => o.id === s.organization_id);
      return {
        ...s,
        organization_name: org ? org.name : 'Central Entity'
      };
    });
    return res.json({ success: true, count: enriched.length, data: enriched });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAllCounters = async (req, res) => {
  try {
    const enriched = memoryDb.queues.map(q => {
      const srv = memoryDb.services.find(s => s.id === q.service_id);
      const org = srv ? memoryDb.organizations.find(o => o.id === srv.organization_id) : null;
      return {
        ...q,
        service_name: srv ? srv.name : 'General Counter',
        organization_name: org ? org.name : 'Central Hub'
      };
    });
    return res.json({ success: true, count: enriched.length, data: enriched });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// BOOKINGS MANAGEMENT
const getAllBookings = async (req, res) => {
  try {
    return res.json({ success: true, count: memoryDb.bookings.length, data: [...memoryDb.bookings].reverse() });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// STAFF MANAGEMENT
const getStaffMembers = async (req, res) => {
  try {
    const staff = memoryDb.users.filter(u => u.role === 'operator' || u.role === 'staff' || u.role === 'admin');
    return res.json({ success: true, count: staff.length, data: staff });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  createUser,
  updateUserRole,
  deleteUser,
  getAllOrganizations,
  createOrganization,
  getAllServices,
  getAllCounters,
  getAllBookings,
  getStaffMembers
};
