const mongoose = require('mongoose');

const painterProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  businessName: { type: String, required: true },
  description: { type: String, required: true },
  serviceTypes: [{
    type: String,
    enum: ['interior', 'exterior', 'commercial', 'residential', 'decorative'],
    required: true
  }],
  experience: { type: Number, required: true }, // years
  hourlyRate: { type: Number, required: true },
  serviceAreas: [{ type: String, required: true }], // cities/areas served
  portfolio: [{ type: String }], // image URLs
  certifications: [{ type: String }],
  availability: {
    monday: { available: Boolean, hours: String },
    tuesday: { available: Boolean, hours: String },
    wednesday: { available: Boolean, hours: String },
    thursday: { available: Boolean, hours: String },
    friday: { available: Boolean, hours: String },
    saturday: { available: Boolean, hours: String },
    sunday: { available: Boolean, hours: String }
  },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  completedJobs: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('PainterProfile', painterProfileSchema);