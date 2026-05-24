const express = require('express');
const router = express.Router();
const { getCurrentPrices, calculateProductPrice } = require('../services/priceService');

// Get current live prices
router.get('/live', async (req, res) => {
  try {
    // Fetch current prices from /models/LivePrice collection. If not available, return mock prices.
    const prices = await getCurrentPrices();

    res.json({
      success: true,
      gold: prices.gold,
      silver: prices.silver,
      diamond: prices.diamond,
      platinum: prices.platinum,
      lastUpdated: prices.lastUpdated,
    });
  } catch (error) {
    console.error('Get live prices error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// Calculate custom jewelry price
router.post('/calculate', async (req, res) => {
  try {
    const { metal, weight, karat, stoneType, stoneWeight, makingCharges } = req.body;

    if (!metal || !weight) {
      return res.status(400).json({
        success: false,
        message: 'Metal and weight are required',
      });
    }

    // Fetch current prices from /models/LivePrice collection. If not available, return mock prices.
    const livePrices = await getCurrentPrices();

    // Create temporary product object for calculation
    const tempProduct = {
      metal,
      weight: Number(weight),
      karat: karat ? Number(karat) : undefined,
      stoneType: stoneType || 'none',
      stoneWeight: stoneWeight ? Number(stoneWeight) : 0,
      makingCharges: makingCharges ? Number(makingCharges) : 10, // Default 10%
      basePrice: 0,
    };

    const estimatedPrice = calculateProductPrice(tempProduct, livePrices);

    res.json({
      success: true,
      estimatedPrice,
      // how the price is calculated, for transparency and debugging purposes
      breakdown: {
        metalPrice: livePrices[metal] * Number(weight) * (karat ? karat / 24 : 1),
        stonePrice: stoneWeight ? livePrices.diamond * Number(stoneWeight) : 0,
        makingCharges: estimatedPrice * (Number(makingCharges || 10) / 100),
      },
    });
  } catch (error) {
    console.error('Calculate price error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

module.exports = router;

