const express = require('express');
const { body } = require('express-validator');
const { createProfile, updateProfile, getProfile, searchPainters } = require('../controllers/painterController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const profileValidation = [
  body('businessName').trim().isLength({ min: 2 }).withMessage('Business name must be at least 2 characters'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
  body('serviceTypes').isArray({ min: 1 }).withMessage('At least one service type is required'),
  body('experience').isNumeric().withMessage('Experience must be a number'),
  body('hourlyRate').isNumeric().withMessage('Hourly rate must be a number'),
  body('serviceAreas').isArray({ min: 1 }).withMessage('At least one service area is required')
];

// Routes
router.post('/profile', auth, authorize('painter'), profileValidation, createProfile);
router.put('/profile', auth, authorize('painter'), updateProfile);
router.get('/profile/:id?', auth, getProfile);
router.get('/', searchPainters);

module.exports = router;