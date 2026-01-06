const express = require('express');
const { body } = require('express-validator');
const { createBooking, getBookings, updateBookingStatus, addMessage } = require('../controllers/bookingController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const bookingValidation = [
  body('painterId').isMongoId().withMessage('Invalid painter ID'),
  body('serviceType').isIn(['interior', 'exterior', 'commercial', 'residential', 'decorative']).withMessage('Invalid service type'),
  body('areaSize').isNumeric().withMessage('Area size must be a number'),
  body('preferredDate').isISO8601().withMessage('Invalid date format'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters')
];

const statusValidation = [
  body('status').isIn(['pending', 'accepted', 'in_progress', 'completed', 'cancelled']).withMessage('Invalid status')
];

const messageValidation = [
  body('message').trim().isLength({ min: 1 }).withMessage('Message cannot be empty')
];

// Routes
router.post('/', auth, authorize('customer'), bookingValidation, createBooking);
router.get('/', auth, getBookings);
router.put('/:id/status', auth, statusValidation, updateBookingStatus);
router.post('/:id/messages', auth, messageValidation, addMessage);

module.exports = router;