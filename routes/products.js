const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, isAdmin } = require('../middleware/auth');

// Get all products with filtering
router.get('/allproducts', async (req, res, next) => {
  try {
    const {
      category,
      metal,
      minPrice,
      maxPrice,
      karat,
      inStock,
      sortBy,
      page = 1,
      limit = 12,
    } = req.query;

    // Build filter query
    const filter = {};
    if (category) {
      // /api/products/allproducts?category=ring --> category = "ring"
      // /api/products/allproducts?category=ring&category=necklace --> category = ["ring", "necklace"]
      filter.category = Array.isArray(category) ? { $in: category } : category; // category can be string or list of string
      // filter.category = "ring"
      // Product.find({category: "ring"})
      // filter.category = { $in: ["ring", "necklace"] }
      // Product.find({category: { $in: ["ring", "necklace"] }})
    }

    if (metal) {
      filter.metal = Array.isArray(metal) ? { $in: metal } : metal;
    }
    
    if (minPrice || maxPrice) {
      // /api/products/allproducts?minPrice=10000
      // /api/products/allproducts?maxPrice=50000
      // /api/products/allproducts?minPrice=10000&maxPrice=50000
      // $gte means Greater Than or Equal To.
      // ?minPrice=10000 --> filter = {currentPrice: {$gte: 10000}}
      // Product.find({currentPrice: { $gte: 10000 }}) --> price >= 10000
      filter.currentPrice = {};
      if (minPrice) filter.currentPrice.$gte = Number(minPrice);
      if (maxPrice) filter.currentPrice.$lte = Number(maxPrice);
    }

    if (karat) {
      // karat.map(Number) : karat = ["18", "22"] --> [18, 22]
      filter.karat = Array.isArray(karat) ? { $in: karat.map(Number) } : Number(karat);
    }

    if (inStock !== undefined) {
      filter.inStock = inStock === 'true';
    }

    // Build sort query
    let sort = {};
    switch (sortBy) {
      case 'price-asc':
        sort = { currentPrice: 1 };
        break;
      case 'price-desc':
        sort = { currentPrice: -1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    // Execute query with pagination
    // ?page=2&limit=10
    const products = await Product.find(filter)
      .sort(sort)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    error.statusCode = 500;
    error.message = 'Error fetching products';
    next(error);
  }
});

// Get single product by ID
router.get('/getproduct/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      return next(error);
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    error.statusCode = 500;
    error.message = 'Error fetching product';
    next(error);
  }
});

module.exports = router;

