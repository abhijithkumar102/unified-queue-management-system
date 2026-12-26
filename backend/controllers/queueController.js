const { memoryDb } = require('../config/db');
const notificationService = require('../services/notificationService');

const getAllQueues = async (req, res) => {
  try {
    const { status, search } = req.query;
    let list = [...memoryDb.queues];

    if (status && status !== 'All') {
      list = list.filter(q => q.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      const queryStr = search.toLowerCase();
      list = list.filter(q => q.queue_name.toLowerCase().includes(queryStr));
    }

    // Attach real counts from tokens
    const enriched = list.map(q => {
      const qTokens = memoryDb.tokens.filter(t => t.queue_id === q.id);
      const waiting = qTokens.filter(t => t.status === 'Waiting').length;
      const serving = qTokens.find(t => t.status === 'Serving');
      return {
        ...q,
        waiting_count: waiting,
        serving_token: serving ? serving.token_number : null
      };
    });

    return res.json({ success: true, count: enriched.length, data: enriched });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getLiveQueueStatus = async (req, res) => {
  try {
    const queueIdNum = req.params.queueId ? parseInt(req.params.queueId) : null;
    let queue = queueIdNum ? memoryDb.queues.find(q => q.id === queueIdNum) : memoryDb.queues[0];
    
    if (!queue && memoryDb.queues.length > 0) {
      queue = memoryDb.queues[0];
    }

    const qId = queue ? queue.id : 101;
    const activeTokens = memoryDb.tokens.filter(t => t.queue_id === qId);

    const servingToken = activeTokens.find(t => t.status === 'Serving') || null;
    const waitingTokens = activeTokens.filter(t => t.status === 'Waiting').sort((a, b) => a.position - b.position);
    const recentCompleted = activeTokens.filter(t => t.status === 'Completed' || t.status === 'No-Show' || t.status === 'Skipped').slice(-5).reverse();

    // All queues summary for selector
    const allQueuesSummary = memoryDb.queues.map(q => ({
      id: q.id,
      queue_name: q.queue_name,
      status: q.status,
      waiting_count: memoryDb.tokens.filter(t => t.queue_id === q.id && t.status === 'Waiting').length
    }));

    return res.json({
      success: true,
      data: {
        queue: queue || { id: 101, queue_name: 'Main Counter Queue', status: 'Active', avg_wait_time: 10 },
        servingToken,
        waitingCount: waitingTokens.length,
        waitingTokens,
        recentCompleted,
        allQueues: allQueuesSummary
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getStaffCounter = async (req, res) => {
  try {
    const queueIdNum = req.query.queue_id ? parseInt(req.query.queue_id) : (memoryDb.queues[0]?.id || 101);
    const queue = memoryDb.queues.find(q => q.id === queueIdNum) || memoryDb.queues[0];

    const qTokens = memoryDb.tokens.filter(t => t.queue_id === queue.id);
    const currentToken = qTokens.find(t => t.status === 'Serving') || null;
    const waitingQueue = qTokens.filter(t => t.status === 'Waiting').sort((a, b) => a.position - b.position);
    const nextToken = waitingQueue[0] || null;

    return res.json({
      success: true,
      data: {
        queue,
        assignedCounter: {
          counter_number: 'Counter 01',
          queue_name: queue.queue_name,
          queue_id: queue.id,
          service_id: queue.service_id,
          status: queue.status
        },
        currentToken,
        nextToken,
        waitingQueue,
        stats: {
          totalServedToday: qTokens.filter(t => t.status === 'Completed').length,
          totalWaiting: waitingQueue.length,
          totalSkipped: qTokens.filter(t => t.status === 'No-Show' || t.status === 'Skipped').length
        },
        availableQueues: memoryDb.queues.map(q => ({ id: q.id, name: q.queue_name }))
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const callNext = async (req, res) => {
  try {
    const queueId = parseInt(req.params.queueId || req.body.queue_id || 101);
    const queue = memoryDb.queues.find(q => q.id === queueId) || memoryDb.queues[0];

    // Complete existing serving token if any
    const existingServing = memoryDb.tokens.find(t => t.queue_id === queue.id && t.status === 'Serving');
    if (existingServing) {
      existingServing.status = 'Completed';
      const b = memoryDb.bookings.find(item => item.id === existingServing.booking_id || item.token_number === existingServing.token_number);
      if (b) b.status = 'Completed';
    }

    // Call first waiting token
    const waitingTokens = memoryDb.tokens
      .filter(t => t.queue_id === queue.id && t.status === 'Waiting')
      .sort((a, b) => a.position - b.position);

    if (waitingTokens.length === 0) {
      return res.json({
        success: true,
        message: 'No waiting tokens in queue.',
        data: null
      });
    }

    const nextTokenToServe = waitingTokens[0];
    nextTokenToServe.status = 'Serving';
    nextTokenToServe.position = 0;
    queue.current_token_number += 1;

    // Re-index remaining waiting tokens
    const remainingWaiting = waitingTokens.slice(1);
    remainingWaiting.forEach((t, idx) => {
      t.position = idx + 1;
      t.est_wait_time_mins = (idx + 1) * (queue.avg_wait_time || 10);
    });

    return res.json({
      success: true,
      message: `Token ${nextTokenToServe.token_number} called to counter.`,
      data: nextTokenToServe
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const startServing = async (req, res) => {
  try {
    const tokenId = parseInt(req.params.tokenId);
    const token = memoryDb.tokens.find(t => t.id === tokenId);
    if (!token) {
      return res.status(404).json({ success: false, message: 'Token not found.' });
    }

    token.status = 'Serving';
    token.position = 0;

    return res.json({
      success: true,
      message: `Token ${token.token_number} is now being served.`,
      data: token
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const completeToken = async (req, res) => {
  try {
    const tokenId = parseInt(req.params.tokenId);
    const token = memoryDb.tokens.find(t => t.id === tokenId);
    if (!token) {
      return res.status(404).json({ success: false, message: 'Token not found.' });
    }

    token.status = 'Completed';
    const booking = memoryDb.bookings.find(b => b.id === token.booking_id || b.token_number === token.token_number);
    if (booking) {
      booking.status = 'Completed';
    }

    return res.json({
      success: true,
      message: `Token ${token.token_number} marked as Completed.`,
      data: token
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const skipToken = async (req, res) => {
  try {
    const tokenId = parseInt(req.params.tokenId);
    const token = memoryDb.tokens.find(t => t.id === tokenId);
    if (!token) {
      return res.status(404).json({ success: false, message: 'Token not found.' });
    }

    token.status = 'No-Show';
    const booking = memoryDb.bookings.find(b => b.id === token.booking_id || b.token_number === token.token_number);
    if (booking) {
      booking.status = 'No-Show';
    }

    // Re-index remaining waiting tokens
    const waitingTokens = memoryDb.tokens.filter(t => t.queue_id === token.queue_id && t.status === 'Waiting');
    waitingTokens.forEach((t, idx) => {
      t.position = idx + 1;
    });

    return res.json({
      success: true,
      message: `Token ${token.token_number} marked as No-Show.`,
      data: token
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateQueueStatus = async (req, res) => {
  try {
    const { queueId } = req.params;
    const { status } = req.body;

    const queue = memoryDb.queues.find(q => q.id === parseInt(queueId));
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Queue not found.' });
    }

    queue.status = status;
    return res.json({ success: true, message: `Queue status updated to ${status}.`, data: queue });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllQueues,
  getLiveQueueStatus,
  getStaffCounter,
  callNext,
  startServing,
  completeToken,
  skipToken,
  updateQueueStatus
};
