const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/adminController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Stats
router.get('/dashboard-stats', verifyToken, requireRole('admin', 'operator'), getDashboardStats);

// User Management
router.get('/users', verifyToken, requireRole('admin'), getUsers);
router.post('/users', verifyToken, requireRole('admin'), createUser);
router.put('/users/:userId/role', verifyToken, requireRole('admin'), updateUserRole);
router.delete('/users/:userId', verifyToken, requireRole('admin'), deleteUser);

// Organizations & Branches
router.get('/organizations', verifyToken, requireRole('admin'), getAllOrganizations);
router.post('/organizations', verifyToken, requireRole('admin'), createOrganization);

// Services & Counters
router.get('/services', verifyToken, requireRole('admin'), getAllServices);
router.get('/counters', verifyToken, requireRole('admin'), getAllCounters);

// Bookings & Staff
router.get('/bookings', verifyToken, requireRole('admin'), getAllBookings);
router.get('/staff', verifyToken, requireRole('admin'), getStaffMembers);

module.exports = router;
