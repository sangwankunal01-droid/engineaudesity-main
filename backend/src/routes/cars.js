const express = require('express');
const db = require('../db/store');

const router = express.Router();

function formatCrDisplay(priceINR) {
  const num = Number(priceINR) || 0;
  if (num >= 10000000) {
    return `₹ ${(num / 10000000).toFixed(2)} Cr`;
  }
  return `₹ ${num.toLocaleString('en-IN')}`;
}

// GET /api/cars
router.get('/', (req, res) => {
  const {
    search = '',
    marque = '',
    category = 'all',
    powertrain = 'all',
    minPriceCr,
    maxPriceCr,
    sort = 'featured',
    limit,
    page = 1,
  } = req.query;

  let cars = db.getCars();

  if (search) {
    const q = String(search).toLowerCase();
    cars = cars.filter(
      (c) =>
        (c.name && c.name.toLowerCase().includes(q)) ||
        (c.marque && c.marque.toLowerCase().includes(q)) ||
        (c.engine && c.engine.toLowerCase().includes(q)) ||
        (c.category && c.category.toLowerCase().includes(q))
    );
  }

  if (marque && marque !== 'all') {
    const marques = String(marque)
      .split(',')
      .map((m) => m.trim().toLowerCase())
      .filter(Boolean);
    cars = cars.filter((c) => marques.includes((c.marque || '').toLowerCase()));
  }

  if (category && category !== 'all') {
    cars = cars.filter((c) => c.category === category);
  }

  if (powertrain && powertrain !== 'all') {
    cars = cars.filter((c) => c.powertrainType === powertrain);
  }

  if (minPriceCr !== undefined) {
    const min = Number(minPriceCr);
    if (!Number.isNaN(min)) {
      cars = cars.filter((c) => c.priceINR / 10000000 >= min);
    }
  }

  if (maxPriceCr !== undefined) {
    const max = Number(maxPriceCr);
    if (!Number.isNaN(max)) {
      cars = cars.filter((c) => c.priceINR / 10000000 <= max);
    }
  }

  if (sort === 'price-asc') cars.sort((a, b) => a.priceINR - b.priceINR);
  else if (sort === 'price-desc') cars.sort((a, b) => b.priceINR - a.priceINR);
  else if (sort === 'power-desc') cars.sort((a, b) => b.power - a.power);
  else if (sort === 'acc-asc') cars.sort((a, b) => a.acceleration - b.acceleration);
  else if (sort === 'year-desc') cars.sort((a, b) => b.year - a.year);

  const total = cars.length;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = limit ? Math.max(1, parseInt(limit, 10)) : total;
  const start = (pageNum - 1) * limitNum;
  const paginated = limit ? cars.slice(start, start + limitNum) : cars;

  res.json({
    data: paginated,
    total,
    page: pageNum,
    limit: limitNum,
  });
});

// GET /api/cars/:id
router.get('/:id', (req, res) => {
  const cars = db.getCars();
  const car = cars.find((c) => c.id === req.params.id);
  if (!car) {
    return res.status(404).json({ error: `Allocation '${req.params.id}' not found.` });
  }
  return res.json({ data: car });
});

// POST /api/cars
router.post('/', (req, res) => {
  const body = req.body || {};
  if (!body.name || !body.marque) {
    return res.status(400).json({ error: 'Vehicle name and marque are required.' });
  }

  const cars = db.getCars();
  const priceINR = Number(body.priceINR) || 50000000;
  const baseSlug = String(body.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  let id = body.id || baseSlug;
  if (cars.some((c) => c.id === id)) {
    id = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;
  }

  const fallbackImg =
    body.images?.exterior ||
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80';

  const newCar = {
    id,
    name: body.name,
    variant: body.variant || 'Atelier Bespoke Edition',
    year: Number(body.year) || 2025,
    marque: body.marque,
    marqueHouse: body.marqueHouse || `${body.marque} Atelier`,
    category: body.category || 'supercar',
    powertrainType: body.powertrainType || 'combustion',
    priceINR,
    priceDisplay: body.priceDisplay || formatCrDisplay(priceINR),
    rating: Number(body.rating) || 5.0,
    reviewsCount: Number(body.reviewsCount) || 1,
    status: body.status || 'Available',
    allocation: body.allocation || 'Bespoke Atelier Mint',
    location: body.location || 'Mumbai BKC Atelier Suite',
    chassisVin: body.chassisVin || `VM-ATELIER-${Math.floor(100000 + Math.random() * 900000)}`,
    engine: body.engine || 'Bespoke High-Output Powertrain',
    displacement: body.displacement || 'Atelier Spec',
    transmission: body.transmission || 'Dual-Clutch Performance',
    drivetrain: body.drivetrain || 'Performance Telemetry AWD/RWD',
    power: Number(body.power) || 700,
    powerUnit: 'HP',
    torque: body.torque || '850 Nm',
    acceleration: Number(body.acceleration) || 3.0,
    accUnit: 's (0-100)',
    topSpeed: Number(body.topSpeed) || 340,
    speedUnit: 'km/h',
    dryWeight: Number(body.dryWeight) || 1480,
    weightUnit: 'kg',
    powerToWeight: body.powerToWeight || '540 HP/Tonne',
    downforce: body.downforce || '420 kg @ 250 km/h',
    braking100To0: body.braking100To0 || '29.5 m (Carbon Ceramic)',
    mileage: body.mileage || '120 km (Delivery Mileage)',
    fuelEconomy: body.fuelEconomy || '12.5 L/100km',
    co2Emissions: body.co2Emissions || '280 g/km',
    soundProfile: body.soundProfile || 'v12-na',
    description:
      body.description ||
      'Bespoke lightweight track edition with verified provenance and concierge readiness.',
    images: {
      exterior: fallbackImg,
      cockpit: body.images?.cockpit || fallbackImg,
      aero: body.images?.aero || fallbackImg,
      profile: body.images?.profile || fallbackImg,
    },
    colors: Array.isArray(body.colors) && body.colors.length
      ? body.colors
      : [
          { name: 'Atelier Obsidian Gold', hex: '#d4af37' },
          { name: 'Nero Carbonio', hex: '#14171d' },
        ],
    features: Array.isArray(body.features) && body.features.length
      ? body.features
      : [
          'Factory Carbon Monocoque',
          'Track-Calibrated Ceramic Braking',
          'Bespoke Atelier Telemetry Suite',
          'Concierge White-Glove Delivery',
        ],
  };

  cars.unshift(newCar);
  db.saveCars(cars);

  return res.status(201).json({
    message: 'Allocation minted into Atelier fleet.',
    data: newCar,
  });
});

// PUT /api/cars/:id
router.put('/:id', (req, res) => {
  const cars = db.getCars();
  const idx = cars.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: `Allocation '${req.params.id}' not found.` });
  }

  const updates = req.body || {};
  const merged = { ...cars[idx], ...updates, id: cars[idx].id };
  if (updates.priceINR !== undefined && !updates.priceDisplay) {
    merged.priceDisplay = formatCrDisplay(updates.priceINR);
  }

  cars[idx] = merged;
  db.saveCars(cars);

  return res.json({
    message: 'Allocation dossier updated.',
    data: merged,
  });
});

// DELETE /api/cars/:id
router.delete('/:id', (req, res) => {
  const cars = db.getCars();
  const idx = cars.findIndex((c) => c.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: `Allocation '${req.params.id}' not found.` });
  }

  const [removed] = cars.splice(idx, 1);
  db.saveCars(cars);

  return res.json({
    message: `Allocation '${removed.id}' decommissioned from fleet.`,
    id: removed.id,
  });
});

module.exports = router;
