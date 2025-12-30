const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data storage
let products = [
  {
    _id: '1',
    name: 'Permanent Heater',
    category: 'heater',
    description: 'High-quality permanent heater for reliable heating during winter events.',
    pricePerDay: 1600,
    quantity: 10,
    image: '/images/heaters/permanent-heater.jpeg',
    specifications: {
      type: 'Permanent',
      power: 'High Efficiency'
    },
    available: true
  },
  {
    _id: '2',
    name: 'Bulb Heater',
    category: 'heater',
    description: 'Traditional bulb heater that provides consistent warmth for indoor events.',
    pricePerDay: 1500,
    quantity: 12,
    image: '/images/heaters/bulb-heater.jpeg',
    specifications: {
      type: 'Bulb',
      power: 'Standard'
    },
    available: true
  },
  {
    _id: '3',
    name: 'Mushroom Heater',
    category: 'heater',
    description: 'Efficient mushroom heater perfect for small to medium-sized events.',
    pricePerDay: 1200,
    quantity: 8,
    image: '/images/heaters/mushroom-heater.jpeg',
    specifications: {
      type: 'Mushroom',
      power: 'Medium'
    },
    available: true
  },
  {
    _id: '4',
    name: 'Electrical Heater',
    category: 'heater',
    description: 'Modern electrical heater with safety features and energy efficiency.',
    pricePerDay: 2000,
    quantity: 6,
    image: '/images/heaters/electrical-heater.jpeg',
    specifications: {
      type: 'Electrical',
      power: 'High'
    },
    available: true
  },
  {
    _id: '10',
    name: 'Blower Heater',
    category: 'heater',
    description: 'Powerful blower heater for quick warming of large spaces.',
    pricePerDay: 1800,
    quantity: 5,
    image: '/images/heaters/blower-heater.jpeg',
    specifications: {
      type: 'Blower',
      power: 'High'
    },
    available: true
  },
  {
    _id: '11',
    name: 'Ceramic Heater',
    category: 'heater',
    description: 'Safe ceramic heater with even heat distribution.',
    pricePerDay: 1700,
    quantity: 7,
    image: '/images/heaters/ceramic-heater.jpeg',
    specifications: {
      type: 'Ceramic',
      power: 'Medium-High'
    },
    available: true
  },
  {
    _id: '12',
    name: 'Infrared Heater',
    category: 'heater',
    description: 'Efficient infrared heater that heats objects directly.',
    pricePerDay: 1900,
    quantity: 6,
    image: '/images/heaters/infrared-heater.jpeg',
    specifications: {
      type: 'Infrared',
      power: 'High'
    },
    available: true
  },
  {
    _id: '13',
    name: 'Oil Filled Heater',
    category: 'heater',
    description: 'Long-lasting oil filled heater with thermostat control.',
    pricePerDay: 1600,
    quantity: 8,
    image: '/images/heaters/oil-filled-heater.jpeg',
    specifications: {
      type: 'Oil Filled',
      power: 'Medium'
    },
    available: true
  },
  {
    _id: '14',
    name: 'Panel Heater',
    category: 'heater',
    description: 'Slim panel heater ideal for wall mounting.',
    pricePerDay: 1500,
    quantity: 10,
    image: '/images/heaters/panel-heater.jpeg',
    specifications: {
      type: 'Panel',
      power: 'Medium'
    },
    available: true
  },
  {
    _id: '15',
    name: 'Radiant Heater',
    category: 'heater',
    description: 'Instant heat radiant heater for spot heating.',
    pricePerDay: 1400,
    quantity: 9,
    image: '/images/heaters/radiant-heater.jpeg',
    specifications: {
      type: 'Radiant',
      power: 'High'
    },
    available: true
  },
  {
    _id: '16',
    name: 'Tower Heater',
    category: 'heater',
    description: 'Compact tower heater with oscillating feature.',
    pricePerDay: 1700,
    quantity: 7,
    image: '/images/heaters/tower-heater.jpeg',
    specifications: {
      type: 'Tower',
      power: 'Medium-High'
    },
    available: true
  },
  {
    _id: '17',
    name: 'Convector Heater',
    category: 'heater',
    description: 'Efficient convector heater with silent operation.',
    pricePerDay: 1600,
    quantity: 8,
    image: '/images/heaters/convector-heater.jpeg',
    specifications: {
      type: 'Convector',
      power: 'Medium'
    },
    available: true
  },
  {
    _id: '18',
    name: 'Halogen Heater',
    category: 'heater',
    description: 'Fast heating halogen heater with multiple settings.',
    pricePerDay: 1500,
    quantity: 10,
    image: '/images/heaters/halogen-heater.jpeg',
    specifications: {
      type: 'Halogen',
      power: 'High'
    },
    available: true
  },
  {
    _id: '19',
    name: 'Quartz Heater',
    category: 'heater',
    description: 'Durable quartz heater for reliable heating.',
    pricePerDay: 1800,
    quantity: 6,
    image: '/images/heaters/quartz-heater.jpeg',
    specifications: {
      type: 'Quartz',
      power: 'High'
    },
    available: true
  },
  {
    _id: '20',
    name: 'Tent Heater',
    category: 'heater',
    description: 'Heavy-duty tent heater for outdoor events.',
    pricePerDay: 2500,
    quantity: 4,
    image: '/images/heaters/tent-heater.jpeg',
    specifications: {
      type: 'Tent',
      power: 'Very High'
    },
    available: true
  },
  // Air Conditioners
  {
    _id: '5',
    name: 'Table AC (4 Ton)',
    category: 'ac',
    description: 'Powerful 4-ton table AC perfect for large indoor events and functions.',
    pricePerDay: 5000,
    quantity: 5,
    image: '/images/acs/table-ac-4ton.jpeg',
    specifications: {
      type: 'Table AC',
      capacity: '4 Ton'
    },
    available: true
  },
  {
    _id: '6',
    name: 'Durable AC (8–30 Ton Capacity)',
    category: 'ac',
    description: 'Heavy-duty durable AC with capacity ranging from 8 to 30 tons for large venues.',
    pricePerDay: 8500,
    quantity: 3,
    image: '/images/acs/durable-ac-8to30ton.jpeg',
    specifications: {
      type: 'Durable AC',
      capacity: '8-30 Ton'
    },
    available: true
  },
  {
    _id: '7',
    name: 'Table AC (3 Ton)',
    category: 'ac',
    description: 'Compact 3-ton table AC suitable for medium-sized indoor events.',
    pricePerDay: 4000,
    quantity: 6,
    image: '/images/acs/table-ac-3ton.jpeg',
    specifications: {
      type: 'Table AC',
      capacity: '3 Ton'
    },
    available: true
  },
  {
    _id: '21',
    name: 'Split AC',
    category: 'ac',
    description: 'Energy-efficient split AC system for quiet operation.',
    pricePerDay: 6000,
    quantity: 4,
    image: '/images/acs/split-ac.jpeg',
    specifications: {
      type: 'Split AC',
      capacity: '2-4 Ton'
    },
    available: true
  },
  {
    _id: '22',
    name: 'Window AC',
    category: 'ac',
    description: 'Traditional window AC unit for small to medium rooms.',
    pricePerDay: 3500,
    quantity: 8,
    image: '/images/acs/window-ac.jpeg',
    specifications: {
      type: 'Window AC',
      capacity: '1-2 Ton'
    },
    available: true
  },
  {
    _id: '23',
    name: 'Portable AC',
    category: 'ac',
    description: 'Mobile portable AC unit with easy installation.',
    pricePerDay: 4500,
    quantity: 6,
    image: '/images/acs/portable-ac.jpeg',
    specifications: {
      type: 'Portable AC',
      capacity: '1-3 Ton'
    },
    available: true
  },
  // Coolers
  {
    _id: '8',
    name: 'Fan',
    category: 'cooler',
    description: 'Refreshing fan that provides cooling relief for outdoor events. Price per piece.',
    pricePerDay: 600,
    quantity: 20,
    image: '/images/coolers/fan.jpeg',
    specifications: {
      type: 'Mist Fan',
      cooling: 'Evaporative'
    },
    available: true
  },
  {
    _id: '9',
    name: 'Evaporative Cooler',
    category: 'cooler',
    description: 'Standard cooler for effective cooling during summer events. Price per piece.',
    pricePerDay: 1000,
    quantity: 15,
    image: '/images/coolers/evaporative-cooler.jpeg',
    specifications: {
      type: 'Evaporative Cooler',
      cooling: 'Water-Based'
    },
    available: true
  },
  {
    _id: '24',
    name: 'Fan Cooler',
    category: 'cooler',
    description: 'Combination fan and cooler for maximum comfort.',
    pricePerDay: 1200,
    quantity: 12,
    image: '/images/coolers/fan-cooler.jpeg',
    specifications: {
      type: 'Fan Cooler',
      cooling: 'Evaporative'
    },
    available: true
  }
];

let workers = [
  {
    _id: '1',
    name: 'Rajesh Kumar',
    specialization: 'setup',
    phone: '+91 99911 755552',
    experience: 5,
    dailyRate: 500,
    available: true
  },
  {
    _id: '2',
    name: 'Vikram Singh',
    specialization: 'delivery',
    phone: '+91 92113 83946',
    experience: 3,
    dailyRate: 400,
    available: true
  },
  {
    _id: '3',
    name: 'Amit Patel',
    specialization: 'installation',
    phone: '+91 98765 43210',
    experience: 7,
    dailyRate: 600,
    available: false
  }
];

let contacts = [];
let analytics = [];

// API Routes for Products
app.get('/api/products', (req, res) => {
  const { category } = req.query;
  let filteredProducts = products;
  
  if (category && category !== 'all') {
    filteredProducts = products.filter(product => product.category === category);
  }
  
  res.json(filteredProducts);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// API Routes for Workers
app.get('/api/workers', (req, res) => {
  const { specialization } = req.query;
  let filteredWorkers = workers;
  
  if (specialization && specialization !== 'all') {
    filteredWorkers = workers.filter(worker => worker.specialization === specialization);
  }
  
  res.json(filteredWorkers);
});

app.get('/api/workers/:id', (req, res) => {
  const worker = workers.find(w => w._id === req.params.id);
  if (!worker) {
    return res.status(404).json({ message: 'Worker not found' });
  }
  res.json(worker);
});

// API Route for Contact
app.post('/api/contact', (req, res) => {
  const contact = {
    _id: Date.now().toString(),
    ...req.body,
    createdAt: new Date()
  };
  
  contacts.push(contact);
  res.status(201).json({ message: 'Contact form submitted successfully!' });
});

// Analytics Routes (in-memory mode)
app.post('/api/analytics/track', (req, res) => {
  const { eventType, page, itemId, itemName, metadata } = req.body;
  
  const analytic = {
    _id: Date.now().toString(),
    eventType,
    page,
    itemId,
    itemName,
    userAgent: req.headers['user-agent'],
    ipAddress: req.ip || req.connection.remoteAddress,
    timestamp: new Date(),
    metadata
  };
  
  analytics.push(analytic);
  res.status(201).json({ message: 'Event tracked successfully' });
});

app.get('/api/analytics/summary', (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const summary = {
      today: {},
      allTime: {},
      recentContacts: [],
      popularProducts: [],
      pageViews: {}
    };

    // Today's stats
    const todayEvents = analytics.filter(event => new Date(event.timestamp) >= today);

    // Count by event type for today
    todayEvents.forEach(event => {
      summary.today[event.eventType] = (summary.today[event.eventType] || 0) + 1;
    });

    // All time stats
    analytics.forEach(event => {
      summary.allTime[event.eventType] = (summary.allTime[event.eventType] || 0) + 1;
      
      // Count page views
      if (event.eventType === 'page_view') {
        summary.pageViews[event.page] = (summary.pageViews[event.page] || 0) + 1;
      }
    });

    // Recent contacts
    const recentContactEvents = analytics
      .filter(event => event.eventType === 'contact_submit')
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 10);

    summary.recentContacts = recentContactEvents.map(event => ({
      page: event.page,
      time: event.timestamp,
      metadata: event.metadata
    }));

    // Popular products
    const productViews = {};
    analytics
      .filter(event => event.eventType === 'product_view')
      .forEach(event => {
        if (!productViews[event.itemId]) {
          productViews[event.itemId] = { 
            name: event.itemName || 'Unknown Product', 
            count: 0 
          };
        }
        productViews[event.itemId].count++;
      });

    // Convert to array and sort
    summary.popularProducts = Object.entries(productViews)
      .map(([id, data]) => ({ ...data, id }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Party Comfort API' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('⚠️  Running in in-memory mode (no MongoDB required)');
});