const express = require('express');
const router = express.Router();
const Wishlist = require('../models/Wishlist')
const { auth } = require('../middleware/auth');

// Get user's wishlist
router.get('/', auth, async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.userId }).populate('products');

    if (!wishlist) {
      wishlist = new Wishlist({ userId: req.userId, products: [] });
      await wishlist.save();
    }

    res.json({
      success: true,
      wishlist: wishlist.products,
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// Add product to wishlist
router.post('/add', auth, async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required',
      });
    }

    let wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      wishlist = new Wishlist({ userId: req.userId, products: [] });
    }

    // Check if product already in wishlist
    if (!wishlist.products.includes(productId)) {
      wishlist.products.push(productId);
      wishlist.updatedAt = Date.now();
      await wishlist.save();
    }

    await wishlist.populate('products');

    res.json({
      success: true,
      wishlist: wishlist.products,
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// Remove product from wishlist
router.delete('/remove/:productId', auth, async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.userId });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found',
      });
    }

    wishlist.products = wishlist.products.filter(
      id => id.toString() !== req.params.productId
    );
    wishlist.updatedAt = Date.now();

    await wishlist.save();
    await wishlist.populate('products');

    res.json({
      success: true,
      wishlist: wishlist.products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

module.exports = router;

