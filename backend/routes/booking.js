const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, cancelToken } = require('../controllers/bookingController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, createBooking);
router.get('/user', verifyToken, getUserBookings);
router.put('/cancel/:tokenId', verifyToken, cancelToken);

module.exports = router;
