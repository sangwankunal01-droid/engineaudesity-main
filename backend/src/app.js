const fs = require('fs');
const path = require('path');
const cors = require('cors');
const express = require('express');
const env = require('./config/env');

const systemRoutes = require('./routes/system');
const carsRoutes = require('./routes/cars');
const bookingsRoutes = require('./routes/bookings');
const inquiriesRoutes = require('./routes/inquiries');
const customizationsRoutes = require('./routes/customizations');
const financingRoutes = require('./routes/financing');

const app = express();

function resolveCorsOrigin() {
  const raw = env.CORS_ORIGIN;
  if (!raw || raw === '*') return true;
  const origins = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return origins.length > 0 ? origins : true;
}

// Security & CORS middleware
app.use(
  cors({
    origin: resolveCorsOrigin(),
    credentials: true,
  })
);
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});
app.use(express.json({ limit: '1mb' }));

// Mount API routes
app.use('/api', systemRoutes);
app.use('/api/cars', carsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/inquiries', inquiriesRoutes);
app.use('/api/customizations', customizationsRoutes);
app.use('/api/financing', financingRoutes);

// API 404 handler
app.use('/api', (req, res) => {
  res.status(404).json({ error: `API endpoint '${req.originalUrl}' not found.` });
});

// Optional production static frontend serving from ../frontend/dist
const FRONTEND_DIST = path.join(__dirname, '..', '..', '..', 'frontend', 'dist');
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.get('*', (req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
}

// Global error handler
app.use((err, req, res, next) => {
  console.error('[API Error]', err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON request body.' });
  }
  return res.status(err.status || 500).json({
    error: err.message || 'Internal Atelier Server Error',
  });
});

module.exports = app;
