const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Product = require('./models/Product');
const Worker = require('./models/Worker');

// Sample products data
const products = [
  // Heaters
  {
    name: "Permanent Heater",
    category: "heater",
    description: "High-quality permanent heater for reliable heating during winter events.",
    pricePerDay: 1600,
    quantity: 10,
    image: "/images/heaters/permanent-heater.jpeg",
    specifications: {
      type: "Permanent",
      power: "High Efficiency"
    },
    available: true
  },
  {
    name: "Bulb Heater",
    category: "heater",
    description: "Traditional bulb heater that provides consistent warmth for indoor events.",
    pricePerDay: 1500,
    quantity: 12,
    image: "/images/heaters/bulb-heater.jpeg",
    specifications: {
      type: "Bulb",
      power: "Standard"
    },
    available: true
  },
  {
    name: "Mushroom Heater",
    category: "heater",
    description: "Compact mushroom-shaped heater perfect for smaller spaces and outdoor events.",
    pricePerDay: 1200,
    quantity: 15,
    image: "/images/heaters/mushroom-heater.jpeg",
    specifications: {
      type: "Mushroom",
      power: "Medium"
    },
    available: true
  },
  {
    name: "Electrical Heater",
    category: "heater",
    description: "Modern electrical heater with advanced safety features and efficient heating.",
    pricePerDay: 2000,
    quantity: 8,
    image: "/images/heaters/electrical-heater.jpeg",
    specifications: {
      type: "Electrical",
      power: "High Performance"
    },
    available: true
  },
  
  // Air Conditioners (AC)
  {
    name: "Table AC (4 Ton)",
    category: "ac",
    description: "Powerful 4-ton table AC perfect for large indoor events and functions.",
    pricePerDay: 5000,
    quantity: 5,
    image: "/images/acs/table-ac-4ton.jpeg",
    specifications: {
      type: "Table AC",
      capacity: "4 Ton"
    },
    available: true
  },
  {
    name: "Durable AC (8–30 Ton Capacity)",
    category: "ac",
    description: "Heavy-duty durable AC with capacity ranging from 8 to 30 tons for large venues.",
    pricePerDay: 8500,
    quantity: 3,
    image: "/images/acs/durable-ac-8to30ton.jpeg",
    specifications: {
      type: "Durable AC",
      capacity: "8-30 Ton"
    },
    available: true
  },
  {
    name: "Table AC (3 Ton)",
    category: "ac",
    description: "Compact 3-ton table AC suitable for medium-sized indoor events.",
    pricePerDay: 4000,
    quantity: 6,
    image: "/images/acs/table-ac-3ton.jpeg",
    specifications: {
      type: "Table AC",
      capacity: "3 Ton"
    },
    available: true
  },
  
  // Fans & Cooling
  {
    name: "Mist Fan",
    category: "cooler",
    description: "Refreshing mist fan that provides cooling relief for outdoor events. Price per piece.",
    pricePerDay: 600,
    quantity: 20,
    image: "/images/coolers/mist-fan.jpeg",
    specifications: {
      type: "Mist Fan",
      cooling: "Evaporative"
    },
    available: true
  },
  {
    name: "Cooler",
    category: "cooler",
    description: "Standard cooler for effective cooling during summer events. Price per piece.",
    pricePerDay: 1000,
    quantity: 15,
    image: "/images/coolers/evaporative-cooler.jpeg",
    specifications: {
      type: "Evaporative Cooler",
      cooling: "Water-Based"
    },
    available: true
  }
];

// Sample workers data
const workers = [
  {
    name: "Rajesh Kumar",
    phone: "+91 98100 12345",
    specialization: "setup",
    experience: 8,
    dailyRate: 1000,
    available: true
  },
  {
    name: "Amit Singh",
    phone: "+91 98100 12346",
    specialization: "setup",
    experience: 6,
    dailyRate: 900,
    available: true
  },
  {
    name: "Vijay Sharma",
    phone: "+91 98100 12347",
    specialization: "delivery",
    experience: 5,
    dailyRate: 800,
    available: true
  },
  {
    name: "Suresh Yadav",
    phone: "+91 98100 12348",
    specialization: "installation",
    experience: 7,
    dailyRate: 950,
    available: true
  },
  {
    name: "Ramesh Verma",
    phone: "+91 98100 12349",
    specialization: "installation",
    experience: 4,
    dailyRate: 750,
    available: true
  },
  {
    name: "Prakash Gupta",
    phone: "+91 98100 12350",
    specialization: "maintenance",
    experience: 10,
    dailyRate: 1100,
    available: true
  },
  {
    name: "Dinesh Kumar",
    phone: "+91 98100 12351",
    specialization: "general",
    experience: 3,
    dailyRate: 700,
    available: true
  },
  {
    name: "Manoj Thakur",
    phone: "+91 98100 12352",
    specialization: "general",
    experience: 4,
    dailyRate: 750,
    available: true
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/partcomfort', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');

    // Clear existing data
    await Product.deleteMany({});
    await Worker.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert sample data
    await Product.insertMany(products);
    console.log('✅ Products seeded');

    await Worker.insertMany(workers);
    console.log('✅ Workers seeded');

    console.log('\n🎉 Database seeded successfully!');
    console.log(`📦 ${products.length} products added`);
    console.log(`👷 ${workers.length} workers added`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();