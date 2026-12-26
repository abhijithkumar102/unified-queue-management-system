const { memoryDb } = require('../config/db');

const updateProfile = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 3;
    const { full_name, phone, avatar } = req.body;

    const user = memoryDb.users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found.' });
    }

    if (full_name) user.full_name = full_name;
    if (phone) user.phone = phone;
    if (avatar) user.avatar = avatar;

    return res.json({
      success: true,
      message: 'Profile updated successfully!',
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  updateProfile
};
