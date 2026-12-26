const express = require('express');
const router = express.Router();
const {
  getAllQueues,
  getLiveQueueStatus,
  getStaffCounter,
  callNext,
  startServing,
  completeToken,
  skipToken,
  updateQueueStatus
} = require('../controllers/queueController');
const { verifyToken, requireRole } = require('../middleware/auth');

// Public Live Queue Tracking
router.get('/', getAllQueues);
router.get('/live', getLiveQueueStatus);
router.get('/live/:queueId', getLiveQueueStatus);

// Staff Dashboard Operations (Allowed for staff, operator, admin)
router.get('/staff/counter', verifyToken, getStaffCounter);
router.post('/call-next/:queueId', verifyToken, callNext);
router.post('/:queueId/next', verifyToken, callNext);
router.put('/tokens/:tokenId/start', verifyToken, startServing);
router.put('/tokens/:tokenId/complete', verifyToken, completeToken);
router.put('/tokens/:tokenId/skip', verifyToken, skipToken);
router.put('/:queueId/status', verifyToken, updateQueueStatus);

module.exports = router;
