const Booking = require('../models/Booking');
const User = require('../models/User');
const PainterProfile = require('../models/PainterProfile');

const createBooking = async (req, res) => {
  try {
    const { painterId, serviceType, areaSize, address, preferredDate, description } = req.body;

    const painter = await User.findById(painterId);
    if (!painter || painter.role !== 'painter') {
      return res.status(404).json({ message: 'Painter not found' });
    }

    const booking = await Booking.create({
      customerId: req.user.id,
      painterId,
      serviceType,
      areaSize,
      address,
      preferredDate,
      description
    });

    await booking.populate(['customerId', 'painterId'], 'name email phone');

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const { status, role } = req.query;
    let query = {};

    if (req.user.role === 'customer') {
      query.customerId = req.user.id;
    } else if (req.user.role === 'painter') {
      query.painterId = req.user.id;
    }

    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('customerId', 'name email phone')
      .populate('painterId', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, estimatedCost, painterNotes, cancellationReason } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Authorization check
    if (req.user.role === 'painter' && booking.painterId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    if (req.user.role === 'customer' && booking.customerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Status transition validation
    const validTransitions = {
      pending: ['accepted', 'cancelled'],
      accepted: ['in_progress', 'cancelled'],
      in_progress: ['completed', 'cancelled'],
      completed: [],
      cancelled: []
    };

    if (!validTransitions[booking.status].includes(status)) {
      return res.status(400).json({ message: 'Invalid status transition' });
    }

    booking.status = status;
    if (estimatedCost) booking.estimatedCost = estimatedCost;
    if (painterNotes) booking.painterNotes = painterNotes;
    if (cancellationReason) booking.cancellationReason = cancellationReason;
    if (status === 'completed') booking.completionDate = new Date();

    await booking.save();

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const addMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is part of this booking
    if (booking.customerId.toString() !== req.user.id && booking.painterId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    booking.messages.push({
      sender: req.user.id,
      message,
      timestamp: new Date()
    });

    await booking.save();
    await booking.populate('messages.sender', 'name');

    res.json({ success: true, messages: booking.messages });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createBooking, getBookings, updateBookingStatus, addMessage };