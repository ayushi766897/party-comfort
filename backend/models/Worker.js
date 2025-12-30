const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true
  },
  specialization: {
    type: String,
    required: true,
    enum: ['setup', 'delivery', 'installation', 'maintenance', 'general']
  },
  experience: {
    type: Number,
    default: 0
  },
  dailyRate: {
    type: Number,
    required: true,
    min: 0
  },
  available: {
    type: Boolean,
    default: true
  },
  photo: {
    type: String,
    default: '/images/default-worker.jpg'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Worker', workerSchema);
