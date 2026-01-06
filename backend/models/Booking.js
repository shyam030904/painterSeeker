const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  painterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  serviceType: {
    type: String,
    enum: ['interior', 'exterior', 'commercial', 'residential', 'decorative'],
    required: true
  },
  areaSize: { type: Number, required: true }, // square feet
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  preferredDate: { type: Date, required: true },
  estimatedDuration: { type: Number }, // days
  description: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  estimatedCost: { type: Number },
  actualCost: { type: Number },
  messages: [{
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    timestamp: { type: Date, default: Date.now }
  }],
  painterNotes: { type: String },
  customerNotes: { type: String },
  completionDate: { type: Date },
  cancellationReason: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);