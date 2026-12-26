const { memoryDb } = require('../config/db');
const notificationService = require('../services/notificationService');

const createBooking = async (req, res) => {
  try {
    const { organization_id, service_id, booking_date, time_slot } = req.body;

    if (!organization_id || !service_id || !booking_date || !time_slot) {
      return res.status(400).json({ success: false, message: 'All booking fields are required.' });
    }

    // 1. Identify Authenticated User from JWT Middleware
    const userId = req.user ? req.user.id : 3;

    // 2. Fetch User Record
    const user = memoryDb.users.find(u => u.id === userId) || {
      id: userId,
      full_name: req.user ? req.user.full_name : 'Alex Johnson',
      phone: '+91 98765 43210'
    };

    // 3. Organization Validation
    const orgIdNum = parseInt(organization_id);
    const org = memoryDb.organizations.find(o => o.id === orgIdNum);
    if (!org) {
      return res.status(400).json({ success: false, message: 'Selected organization is not available.' });
    }

    // 4. Service Validation
    const srvIdNum = parseInt(service_id);
    const service = memoryDb.services.find(s => s.id === srvIdNum);
    if (!service) {
      return res.status(400).json({ success: false, message: 'Selected service is not available.' });
    }

    // 5. Prevent exact duplicate booking by the same user on the same date & timeslot
    const duplicateBooking = memoryDb.bookings.find(b =>
      b.user_id === user.id &&
      b.service_id === service.id &&
      b.booking_date === booking_date &&
      b.time_slot === time_slot &&
      b.status !== 'Cancelled'
    );
    if (duplicateBooking) {
      return res.status(409).json({
        success: false,
        message: 'You already hold an active appointment for this service at this time slot.'
      });
    }

    // 6. Find or create queue
    let queue = memoryDb.queues.find(q => q.service_id === service.id);
    if (!queue) {
      queue = {
        id: 100 + memoryDb.queues.length + 1,
        service_id: service.id,
        queue_name: `${service.name} Counter Queue`,
        status: 'Active',
        max_daily_capacity: 100,
        current_token_number: 1,
        total_issued: 10,
        avg_wait_time: service.avg_service_time_mins || 10
      };
      memoryDb.queues.push(queue);
    }

    queue.total_issued += 1;
    const seqNum = String(queue.total_issued).padStart(4, '0');
    const tokenNumber = `${service.code || 'TOK'}-${seqNum}`;

    // Compute queue position & estimated wait time
    const waitingInQueue = memoryDb.tokens.filter(t => t.queue_id === queue.id && t.status === 'Waiting').length;
    const estWaitMins = (waitingInQueue + 1) * (service.avg_service_time_mins || 10);

    const booking = {
      id: 900 + memoryDb.bookings.length + 1,
      user_id: user.id,
      service_id: service.id,
      organization_id: org.id,
      organization_name: org.name,
      service_name: service.name,
      booking_date,
      time_slot,
      status: 'Active',
      token_number: tokenNumber,
      created_at: new Date().toISOString()
    };

    const token = {
      id: 500 + memoryDb.tokens.length + 1,
      token_number: tokenNumber,
      booking_id: booking.id,
      user_id: user.id,
      user_name: user.full_name,
      queue_id: queue.id,
      service_name: service.name,
      organization_name: org.name,
      status: 'Waiting',
      position: waitingInQueue + 1,
      est_wait_time_mins: estWaitMins,
      created_at: new Date().toISOString()
    };

    memoryDb.bookings.push(booking);
    memoryDb.tokens.push(token);

    // 7. Notification
    const smsResult = await notificationService.sendTokenBookingSMS({
      user,
      booking,
      token,
      organization: org,
      service
    });

    return res.status(201).json({
      success: true,
      message: 'Token booked successfully.',
      data: {
        booking,
        token,
        smsResult
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 3;
    const userBookings = memoryDb.bookings.filter(b => b.user_id === userId);

    // Calculate real dashboard statistics
    const todayStr = new Date().toISOString().split('T')[0];
    const totalBookings = userBookings.length;
    const upcomingAppointments = userBookings.filter(b => b.status === 'Active' && b.booking_date >= todayStr).length;
    
    // Check tokens status for active tokens
    const userTokens = memoryDb.tokens.filter(t => t.user_id === userId);
    const activeTokens = userTokens.filter(t => t.status === 'Waiting' || t.status === 'Serving').length;
    const completedAppointments = userTokens.filter(t => t.status === 'Completed').length;

    // Attach latest token status to each booking
    const enrichedBookings = userBookings.map(b => {
      const associatedToken = memoryDb.tokens.find(t => t.booking_id === b.id || t.token_number === b.token_number);
      return {
        ...b,
        token_id: associatedToken ? associatedToken.id : null,
        queue_status: associatedToken ? associatedToken.status : b.status,
        position: associatedToken ? associatedToken.position : 0,
        est_wait_time_mins: associatedToken ? associatedToken.est_wait_time_mins : 0
      };
    }).reverse();

    return res.json({
      success: true,
      count: enrichedBookings.length,
      data: enrichedBookings,
      stats: {
        totalBookings,
        upcomingAppointments,
        activeTokens,
        completedAppointments
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const cancelToken = async (req, res) => {
  try {
    const { tokenId } = req.params;
    const token = memoryDb.tokens.find(t => t.id === parseInt(tokenId) || t.booking_id === parseInt(tokenId));
    if (!token) {
      return res.status(404).json({ success: false, message: 'Booking token not found.' });
    }

    token.status = 'Cancelled';
    const booking = memoryDb.bookings.find(b => b.id === token.booking_id || b.token_number === token.token_number);
    if (booking) {
      booking.status = 'Cancelled';
    }

    // Recompute waiting positions for other tokens in queue
    const queueTokens = memoryDb.tokens.filter(t => t.queue_id === token.queue_id && t.status === 'Waiting');
    queueTokens.forEach((t, idx) => {
      t.position = idx + 1;
    });

    return res.json({ success: true, message: 'Booking has been cancelled successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  cancelToken
};
