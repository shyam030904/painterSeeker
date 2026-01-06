const PainterProfile = require('../models/PainterProfile');
const User = require('../models/User');

const createProfile = async (req, res) => {
  try {
    const existingProfile = await PainterProfile.findOne({ userId: req.user.id });
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists' });
    }

    const profile = await PainterProfile.create({
      userId: req.user.id,
      ...req.body
    });

    await profile.populate('userId', 'name email phone');

    res.status(201).json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const profile = await PainterProfile.findOneAndUpdate(
      { userId: req.user.id },
      req.body,
      { new: true, runValidators: true }
    ).populate('userId', 'name email phone');

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = id || req.user.id;

    const profile = await PainterProfile.findOne({ userId })
      .populate('userId', 'name email phone address');

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const searchPainters = async (req, res) => {
  try {
    const { serviceType, location, minRating, maxRate, page = 1, limit = 10 } = req.query;

    let query = {};
    
    if (serviceType) {
      query.serviceTypes = { $in: [serviceType] };
    }
    
    if (location) {
      query.serviceAreas = { $regex: location, $options: 'i' };
    }
    
    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }
    
    if (maxRate) {
      query.hourlyRate = { $lte: parseFloat(maxRate) };
    }

    const painters = await PainterProfile.find(query)
      .populate('userId', 'name email isVerified')
      .select('-userId.phone') // Hide contact details initially
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ rating: -1, totalReviews: -1 });

    const total = await PainterProfile.countDocuments(query);

    res.json({
      success: true,
      painters,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createProfile, updateProfile, getProfile, searchPainters };