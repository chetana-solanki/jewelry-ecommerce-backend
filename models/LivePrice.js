const mongoose = require('mongoose');

const livePriceSchema = new mongoose.Schema({
  gold: {
    type: Number,
    required: true,
    // Price per gram in INR
  },
  silver: {
    type: Number,
    required: true,
    // Price per gram in INR
  },
  diamond: {
    type: Number,
    required: true,
    // Price per carat in INR
  },
  platinum: {
    type: Number,
    default: 0,
    // Price per gram in INR
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('LivePrice', livePriceSchema);

