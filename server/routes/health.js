const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

/**
 * GET /api/health
 * Returns service status, uptime, and database connection state.
 */
router.get('/', (req, res) => {
  const dbStateMap = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting'
  };

  const status = {
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      status: dbStateMap[mongoose.connection.readyState] || 'Unknown',
      name: mongoose.connection.name || 'autocare_nepal'
    },
    environment: process.env.NODE_ENV || 'development'
  };

  res.json(status);
});

module.exports = router;
