const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  service: { type: String, required: true },
  serviceDetail: { type: String, trim: true, default: '' },
  email: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, default: '' },
  appointmentDate: { type: String, required: true },
  timeSlot: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Appointment', appointmentSchema);