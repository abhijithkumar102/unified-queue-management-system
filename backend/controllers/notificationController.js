const { memoryDb } = require('../config/db');

const getNotifications = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 3;
    const userNotifs = memoryDb.notifications.filter(n => n.user_id === userId);
    return res.json({ success: true, count: userNotifs.length, data: userNotifs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notif = memoryDb.notifications.find(n => n.id === parseInt(id));
    if (notif) {
      notif.is_read = 1;
      return res.json({ success: true, message: 'Notification marked as read.' });
    }
    return res.status(404).json({ success: false, message: 'Notification not found.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getNotifications,
  markAsRead
};
