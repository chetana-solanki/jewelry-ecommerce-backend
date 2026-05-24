const axios = require('axios');
const LivePrice = require('../models/LivePrice');
const Product = require('../models/Product');

const initialGoldPrice = 6500;
const initialSilverPrice = 85;
const initialPlatinumPrice = 3200;
const initialDiamondPrice = 400000; // Average price per carat in INR
const initialRubyPrice = 50000;      // Natural rubies
const initialEmeraldPrice = 40000;   // Natural emeralds
const initialSapphirePrice = 45000;  // Natural sapphires 

// Fetch live prices from Gold API (goldapi.io) in INR
const fetchLivePricesFromAPI = async () => {
  try {
    const apiKey = process.env.GOLD_API_KEY;

    if (!apiKey) {
      console.warn('GOLD_API_KEY not configured, using mock prices');
      return getMockPrices();
    }

    const headers = {
      'x-access-token': apiKey,
      'Content-Type': 'application/json',
    };

    // Fetch Gold price in INR
    const goldResponse = await axios.get('https://www.goldapi.io/api/XAU/INR', {
      headers,
    });

    // Fetch Silver price in INR
    const silverResponse = await axios.get('https://www.goldapi.io/api/XAG/INR', {
      headers,
    });

    // Fetch Platinum price in INR
    const platinumResponse = await axios.get('https://www.goldapi.io/api/XPT/INR', {
      headers,
    });

    // GoldAPI returns price per gram directly for INR
    const goldPerGram = goldResponse.data?.price_gram_24k || initialGoldPrice;
    const silverPerGram = silverResponse.data?.price_gram_24k || initialSilverPrice;
    const platinumPerGram = platinumResponse.data?.price_gram_24k || initialPlatinumPrice;

    console.log('✅ Live prices fetched from GoldAPI (INR):');
    console.log(`   Gold: ₹${goldPerGram.toFixed(2)}/gram`);
    console.log(`   Silver: ₹${silverPerGram.toFixed(2)}/gram`);
    console.log(`   Platinum: ₹${platinumPerGram.toFixed(2)}/gram`);

    return {
      gold: goldPerGram,
      silver: silverPerGram,
      platinum: platinumPerGram,
      diamond: initialDiamondPrice, // Diamond prices in INR per carat (average)
    };
  } catch (error) {
    console.error('Error fetching live prices:', error.message);
    console.error('Error details:', error.response?.data || error.message);
    console.warn('⚠️  Falling back to mock prices');
    return getMockPrices();
  }
};

// Mock prices for development/testing (in INR)
const getMockPrices = () => ({
  gold: initialGoldPrice,       // INR per gram (24K) - Updated to realistic price
  silver: initialSilverPrice,       // INR per gram - Updated to realistic price
  platinum: initialPlatinumPrice,   // INR per gram - Updated to realistic price
  diamond: initialDiamondPrice,  // INR per carat (average)
});

// Update live prices in database
const updateLivePrices = async () => {
  try {
    const prices = await fetchLivePricesFromAPI();

    // Update or create live price document
    await LivePrice.findOneAndUpdate(
      {}, // Agar tumhari collection me sirf 1 document hona chahiye (global settings / live price), tab {} use karte hain.
      {
        gold: prices.gold,
        silver: prices.silver,
        platinum: prices.platinum,
        diamond: prices.diamond,
        lastUpdated: new Date(),
      },
      { upsert: true, new: true } // upsert --> Document mil gaya Update ho jayega , Document nahi mila	Naya document create ho jayega
    );

    // Update product prices based on new live prices
    await updateProductPrices(prices);

    return prices;
  } catch (error) {
    console.error('Error updating live prices:', error.message);
    throw error;
  }
};

// Update all product prices based on live market rates
const updateProductPrices = async (livePrices) => {
  try {
    const products = await Product.find(); // find all products without any filter

    for (const product of products) {
      const newPrice = calculateProductPrice(product, livePrices); // 1 product ke liye new price calculate karo, livePrices : gold, silver, platinum, diamond ke current prices
      product.currentPrice = newPrice;
      await product.save();
    }

    console.log(`Updated prices for ${products.length} products`);
  } catch (error) {
    console.error('Error updating product prices:', error.message);
  }
};

// Realistic prices for gemstones in INR per carat
const stonePrices = {
  diamond: initialDiamondPrice,  // High-quality diamonds
  ruby: initialRubyPrice,      // Natural rubies
  emerald: initialEmeraldPrice,   // Natural emeralds
  sapphire: initialSapphirePrice,  // Natural sapphires
  none: 0,
};

// Calculate product price based on metal, weight, and stones
const calculateProductPrice = (product, livePrices) => {
  let price = 0;

  // Calculate metal price
  if (product.metal === 'gold') {
    const karatMultiplier = product.karat ? product.karat / 24 : 1; // 18K gold is 18/24 of pure gold price, if karat is not provided, assume 24K
    price += livePrices.gold * product.weight * karatMultiplier; // price = gold price per gram * weight in grams * karat multiplier
  } else if (product.metal === 'silver') {
    price += livePrices.silver * product.weight; // Silver is usually priced per gram without karat differentiation
  } else if (product.metal === 'platinum') {
    price += livePrices.platinum * product.weight; // Platinum is usually priced per gram without karat differentiation
  }

  // Add stone price with realistic gem pricing
  // if product has a stone type and weight, calculate stone price based on current market rates for that stone
  if (product.stoneType && product.stoneType !== 'none' && product.stoneWeight) {
    const stonePrice = stonePrices[product.stoneType] || stonePrices.diamond; // if stone type is not recognized, default to diamond price
    price += stonePrice * product.stoneWeight; // price = stone price per carat * weight in carats
  }

  // Add making charges
  if (product.makingCharges) {
    price += price * (product.makingCharges / 100); // making charges as percentage of total price
  }

  // Add base price (design/craftsmanship charges)
  price += product.basePrice;

  return Math.round(price * 100) / 100; // Round to 2 decimal places
};

// Get current live prices
const getCurrentPrices = async () => {
  try {
    let prices = await LivePrice.findOne();

    if (!prices) {
      // If no prices in DB, fetch and save
      prices = await updateLivePrices();
    }

    return prices;
  } catch (error) {
    console.error('Error getting current prices:', error.message);
    return getMockPrices();
  }
};

module.exports = {
  updateLivePrices,
  getCurrentPrices,
  calculateProductPrice,
  getMockPrices,
};

