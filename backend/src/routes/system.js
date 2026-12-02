const express = require('express');
const env = require('../config/env');
const db = require('../db/store');

const router = express.Router();
const SERVER_BOOT_TIME = Date.now();

// GET /api/health
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    version: env.API_VERSION,
    environment: env.NODE_ENV,
    service: 'Velocity Motors Atelier API',
    uptimeSeconds: Math.round((Date.now() - SERVER_BOOT_TIME) / 1000),
    timestamp: new Date().toISOString(),
  });
});

// GET /api/stats
router.get('/stats', (req, res) => {
  const cars = db.getCars();
  const bookings = db.getBookings();
  const inquiries = db.getInquiries();

  const totalValuationINR = cars.reduce((sum, c) => sum + (Number(c.priceINR) || 0), 0);
  const totalValuationCr = (totalValuationINR / 10000000).toFixed(2);
  const activeReservations = bookings.filter((b) => b.status !== 'Cancelled').length;
  const pendingInquiriesCount = inquiries.filter(
    (i) => i.status && !i.status.toLowerCase().includes('closed')
  ).length;

  const accelerations = cars.map((c) => Number(c.acceleration)).filter((n) => n > 0);
  const horsepowers = cars.map((c) => Number(c.power)).filter((n) => n > 0);

  res.json({
    totalAllocations: cars.length,
    totalValuationINR,
    totalValuationCr,
    activeReservations,
    pendingInquiriesCount,
    fastestZeroToHundred: accelerations.length ? Math.min(...accelerations) : 2.5,
    highestHorsepower: horsepowers.length ? Math.max(...horsepowers) : 1015,
  });
});

// GET /api/telemetry/live
router.get('/telemetry/live', (req, res) => {
  const jitter = (base, range) => (base + (Math.random() - 0.5) * range).toFixed(1);
  const forexJitter = (base, range) => (base + (Math.random() - 0.5) * range).toFixed(2);

  res.json({
    data: {
      timestamp: new Date().toISOString(),
      circuits: [
        { name: 'Fiorano', tempC: jitter(22.4, 0.8), condition: 'Dry (Optimum Grip)' },
        { name: 'Nürburgring', tempC: jitter(16.2, 0.8), condition: 'Clear' },
        { name: 'Silverstone', tempC: jitter(18.5, 0.8), condition: 'High-Downforce' },
      ],
      forexRates: {
        EUR_INR: forexJitter(91.24, 0.3),
        USD_INR: forexJitter(85.8, 0.2),
        GBP_INR: forexJitter(109.45, 0.4),
      },
    },
  });
});

module.exports = router;
