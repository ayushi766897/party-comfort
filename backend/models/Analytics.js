const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  eventType: {
    type: String,
    required: true,
    enum: ['page_view', 'product_view', 'worker_view', 'contact_submit', 'whatsapp_click', 'phone_click']
  },
  page: {
    type: String,
    required: true
  },
  itemId: {
    type: String
  },
  itemName: {
    type: String
  },
  userAgent: {
    type: String
  },
  ipAddress: {
    type: String
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  metadata: {
    type: Object
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Analytics', analyticsSchema);
