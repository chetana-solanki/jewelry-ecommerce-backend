require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/database');

const categories = ['ring', 'necklace', 'bracelet', 'earring', 'pendant'];
const metals = ['gold', 'silver', 'platinum'];
const stoneTypes = ['diamond', 'ruby', 'emerald', 'sapphire', 'none'];

const productNames = {
  ring: [
    'Classic Diamond Ring',
    'Emerald Elegance Ring',
    'Ruby Romance Ring',
    'Sapphire Solitaire Ring',
    'Gold Band Ring',
    'Vintage Filigree Ring',
    'Modern Geometric Ring',
    'Three Stone Ring',
    'Twisted Band Ring',
    'Halo Diamond Ring',
    'Cushion Cut Ring',
    'Oval Diamond Ring',
    'Radiant Style Ring',
    'Pear Shaped Ring',
    'Split Shank Ring',
  ],
  necklace: [
    'Diamond Pendant Necklace',
    'Ruby Drop Necklace',
    'Emerald Statement Necklace',
    'Sapphire Chain Necklace',
    'Gold Bar Necklace',
    'Cross Pendant Necklace',
    'Layered Gold Necklace',
    'Heart Pendant Necklace',
    'Locket Necklace',
    'Chunky Chain Necklace',
    'Delicate Gold Chain',
    'Birthstone Necklace',
    'Pearl Drop Necklace',
    'Multi-Strand Necklace',
    'Personalized Name Necklace',
  ],
  bracelet: [
    'Tennis Diamond Bracelet',
    'Ruby Beaded Bracelet',
    'Gold Link Bracelet',
    'Sapphire Charm Bracelet',
    'Emerald Gemstone Bracelet',
    'Silver Bangle Bracelet',
    'Diamond Cuff Bracelet',
    'Hinged Bangle Bracelet',
    'Station Bracelet',
    'Flex Bracelet',
    'Rope Bracelet',
    'Byzantine Bracelet',
    'Filigree Bracelet',
    'Cluster Bracelet',
    'Mesh Bracelet',
  ],
  earring: [
    'Diamond Stud Earrings',
    'Ruby Drop Earrings',
    'Emerald Chandelier Earrings',
    'Sapphire Hoop Earrings',
    'Gold Ball Studs',
    'Pearl Drop Earrings',
    'Cluster Earrings',
    'Huggie Hoop Earrings',
    'Dangle Earrings',
    'Threader Earrings',
    'Geometric Earrings',
    'Vintage Filigree Earrings',
    'Bar Earrings',
    'Shield Shaped Earrings',
    'Crescent Moon Earrings',
  ],
  pendant: [
    'Diamond Pendant',
    'Ruby Heart Pendant',
    'Emerald Cross Pendant',
    'Sapphire Locket Pendant',
    'Gold Oval Pendant',
    'Religious Icon Pendant',
    'Zodiac Pendant',
    'Star Pendant',
    'Moon Pendant',
    'Butterfly Pendant',
    'Angel Wings Pendant',
    'Compass Pendant',
    'Key Pendant',
    'Shield Pendant',
    'Lion Head Pendant',
  ],
};

// Real jewelry product images from Unsplash
const productImages = {
  ring: [
    'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1589207212797-cfd546dea0fe?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1561812350-932aed735105?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1705326455036-0fab8ecba04d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1567523977592-7959bc5df51e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1720093601709-66ce9c0068a1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1626122780071-c09d403b8e32?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1701777696655-17fb18395ccc?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1626784214536-d859187e0bd0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1678554875448-b98cf9fe08de?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1678730056405-0cf5eaaad097?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1713950920412-97799efdf870?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1727784635912-6f6e95d2f66a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1588892239270-bab4a57b4b67?w=400&h=400&fit=crop',
  ],
  necklace: [
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1513623935135-51e036b1b881?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1532569010619-a698e574fbb7?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599170299402-e55e5fdf0f86?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c28bde71600b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515562141207-5dca89f41e10?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1550410260-a674d1e689f0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520632066474-c7de8eb139d1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1612528443702-f6741f271a6e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535388636331-0b8e02b94e11?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526979033696-b05b46936199?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
  ],
  bracelet: [
    'https://images.unsplash.com/photo-1629118639934-2b241503956c?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515562141207-5dca89f41e10?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1550410260-a674d1e689f0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520632066474-c7de8eb139d1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1612528443702-f6741f271a6e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535388636331-0b8e02b94e11?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526979033696-b05b46936199?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599170299402-e55e5fdf0f86?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c28bde71600b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520632066474-c7de8eb139d1?w=400&h=400&fit=crop',
  ],
  earring: [
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1513623935135-51e036b1b881?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c28bde71600b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599170299402-e55e5fdf0f86?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535388636331-0b8e02b94e11?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526979033696-b05b46936199?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1612528443702-f6741f271a6e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1550410260-a674d1e689f0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520632066474-c7de8eb139d1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515562141207-5dca89f41e10?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
  ],
  pendant: [
    'https://images.unsplash.com/photo-1599170299402-e55e5fdf0f86?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c28bde71600b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520632066474-c7de8eb139d1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1612528443702-f6741f271a6e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535388636331-0b8e02b94e11?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1526979033696-b05b46936199?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1550410260-a674d1e689f0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1513623935135-51e036b1b881?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c28bde71600b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1599170299402-e55e5fdf0f86?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1509941943102-10c232535736?w=400&h=400&fit=crop',
  ],
};

const descriptions = {
  ring: 'Beautiful and elegant ring perfect for any occasion',
  necklace: 'Stunning necklace that adds charm and grace to your look',
  bracelet: 'Elegant bracelet crafted with precision and style',
  earring: 'Exquisite earrings that frame your face beautifully',
  pendant: 'Refined pendant that complements any necklace',
};

const generateProducts = () => {
  const products = [];

  categories.forEach((category) => {
    productNames[category].forEach((name, index) => {
      const randomMetal = metals[Math.floor(Math.random() * metals.length)];
      const randomStone = stoneTypes[Math.floor(Math.random() * stoneTypes.length)];
      const weight = Math.floor(Math.random() * 15) + 2; // 2-17 grams
      const stoneWeight = randomStone !== 'none' ? Math.floor(Math.random() * 5) + 0.5 : 0; // 0.5-5.5 carats
      const basePrice = Math.floor(Math.random() * 50000) + 5000; // 5000-55000
      const makingCharges = Math.floor(Math.random() * 30) + 10; // 10-40%

      // Get image URL from productImages array, cycling through available images
      const imageIndex = index % productImages[category].length;
      const imageUrl = productImages[category][imageIndex];

      products.push({
        name: name,
        description: `${descriptions[category]}. This premium piece features ${randomMetal} construction with fine craftsmanship.`,
        category: category,
        metal: randomMetal,
        karat: randomMetal === 'gold' ? [14, 18, 22, 24][Math.floor(Math.random() * 4)] : null,
        weight: weight,
        stoneType: randomStone,
        stoneWeight: stoneWeight,
        basePrice: basePrice,
        currentPrice: basePrice + Math.floor(basePrice * (makingCharges / 100)),
        images: [imageUrl],
        inStock: Math.random() > 0.2, // 80% chance of being in stock
        stockQuantity: Math.floor(Math.random() * 50) + 1,
        makingCharges: makingCharges,
      });
    });
  });

  return products;
};

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('🔄 Clearing existing products...');
    await Product.deleteMany({});
    console.log('✅ Products cleared successfully');

    console.log('🌱 Generating new products...');
    const products = generateProducts();

    console.log(`📦 Inserting ${products.length} products...`);
    await Product.insertMany(products);
    console.log('✅ Products seeded successfully!');

    console.log('\n📊 Summary:');
    categories.forEach((category) => {
      console.log(`   - ${category.charAt(0).toUpperCase() + category.slice(1)}: 15 products`);
    });

    mongoose.connection.close();
    console.log('\n✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
