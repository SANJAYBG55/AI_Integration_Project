const express = require('express');
const {
  getStats,
  getDailyInsights,
  getRecentActivity
} = require('../controllers/insightsController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Routes
router.get('/stats', getStats);
router.get('/daily', getDailyInsights);
router.get('/recent', getRecentActivity);

module.exports = router;
