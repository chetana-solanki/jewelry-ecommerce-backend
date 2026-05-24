const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['ring', 'necklace', 'bracelet', 'earring', 'pendant'],
  },
  metal: {
    type: String,
    required: true,
    enum: ['gold', 'silver', 'platinum'],
  },
  karat: {
    type: Number,
    // For gold: 14, 18, 22, 24
  },
  weight: {
    type: Number,
    required: true,
    // Weight in grams
  },
  stoneType: {
    type: String,
    enum: ['diamond', 'ruby', 'emerald', 'sapphire', 'none'],
    default: 'none',
  },
  stoneWeight: {
    type: Number,
    // Weight in carats
  },
  basePrice: {
    type: Number,
    required: true,
    // Base price without live market calculation
  },
  currentPrice: {
    type: Number,
    required: true,
    // Current price with live market rates
  },
  images: [{
    type: String,
  }],
  inStock: {
    type: Boolean,
    default: true,
  },
  stockQuantity: {
    type: Number,
    default: 0,
  },
  makingCharges: {
    type: Number,
    default: 0,
    // Additional making charges percentage
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for search and filtering
productSchema.index({ name: 'text', description: 'text' }); // read 
productSchema.index({ category: 1, metal: 1, inStock: 1 }); // read

// Update timestamp on save
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);

