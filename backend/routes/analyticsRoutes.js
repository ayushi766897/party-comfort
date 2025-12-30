const express = require('express');
const router = express.Router();
const Analytics = require('../models/Analytics');

// Track event
router.post('/track', async (req, res) => {
  try {
    const { eventType, page, itemId, itemName, metadata } = req.body;
    
    const analytics = new Analytics({
      eventType,
      page,
      itemId,
      itemName,
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip || req.connection.remoteAddress,
      metadata
    });

    await analytics.save();
    res.status(201).json({ message: 'Event tracked successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get analytics summary
router.get('/summary', async (req, res) => {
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
    const todayEvents = await Analytics.find({ 
      timestamp: { $gte: today } 
    });

    // Count by event type for today
    todayEvents.forEach(event => {
      summary.today[event.eventType] = (summary.today[event.eventType] || 0) + 1;
    });

    // All time stats
    const allEvents = await Analytics.find();
    allEvents.forEach(event => {
      summary.allTime[event.eventType] = (summary.allTime[event.eventType] || 0) + 1;
      
      // Count page views
      if (event.eventType === 'page_view') {
        summary.pageViews[event.page] = (summary.pageViews[event.page] || 0) + 1;
      }
    });

    // Recent contacts
    const recentContactEvents = await Analytics.find({ 
      eventType: 'contact_submit' 
    })
    .sort({ timestamp: -1 })
    .limit(10);

    summary.recentContacts = recentContactEvents.map(event => ({
      page: event.page,
      time: event.timestamp,
      metadata: event.metadata
    }));

    // Popular products
    const productViews = await Analytics.aggregate([
      { $match: { eventType: 'product_view' } },
      { $group: { 
          _id: '$itemId', 
          name: { $first: '$itemName' },
          count: { $sum: 1 } 
        } 
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    summary.popularProducts = productViews;

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get detailed analytics
router.get('/detailed', async (req, res) => {
  try {
    const { startDate, endDate, eventType } = req.query;
    
    const filter = {};
    if (startDate || endDate) {
      filter.timestamp = {};
      if (startDate) filter.timestamp.$gte = new Date(startDate);
      if (endDate) filter.timestamp.$lte = new Date(endDate);
    }
    if (eventType) filter.eventType = eventType;

    const analytics = await Analytics.find(filter)
      .sort({ timestamp: -1 })
      .limit(100);

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
