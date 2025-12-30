const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['heater', 'cooler', 'ac', 'tent', 'chair', 'table', 'lighting', 'sound', 'decoration', 'other']
  },
  description: {
    type: String,
    required: true
  },
  pricePerDay: {
    type: Number,
    required: true,
    min: 0
  },
  quantity: {
    type: Number,
    required: true,
    default: 1,
    min: 0
  },
  image: {
    type: String,
    default: '/images/default-product.jpg'
  },
  specifications: {
    type: Map,
    of: String
  },
  available: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);