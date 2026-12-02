const express = require('express');
const db = require('../db/store');

const router = express.Router();

function generateCipher(atelier = 'MUM') {
  const code = String(atelier).replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'ATL';
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `VM-${code}-${digits}`;
}

// GET /api/bookings
router.get('/', (req, res) => {
  let bookings = db.getBookings();
  const { status, atelier } = req.query;

  if (status) {
    bookings = bookings.filter((b) => b.status === status);
  }
  if (atelier) {
    bookings = bookings.filter((b) => b.atelier === atelier);
  }

  bookings.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  res.json({
    data: bookings,
    total: bookings.length,
  });
});

// POST /api/bookings
router.post('/', (req, res) => {
  const {
    carId,
    carName,
    clientName,
    clientEmail = 'collector@atelier.sovereign',
    clientPhone = '+91 99000 00000',
    atelier = 'Mumbai BKC Suite',
    date = 'Immediate Appointment',
    timeSlot = 'VIP Private Circuit Appointment',
    chauffeurService = true,
    notes = 'White-Glove inspection and dynamic telemetry evaluation.',
  } = req.body || {};

  if (!carId || !clientName) {
    return res.status(400).json({ error: 'carId and clientName are required.' });
  }

  const cars = db.getCars();
  const car = cars.find((c) => c.id === carId);
  const resolvedCarName = carName || (car ? `${car.name} (${car.variant})` : carId);

  const cipherCode = generateCipher(atelier);
  const newBooking = {
    id: cipherCode,
    carId,
    carName: resolvedCarName,
    clientName,
    clientEmail,
    clientPhone,
    atelier,
    date,
    timeSlot,
    chauffeurService: Boolean(chauffeurService),
    status: 'Confirmed',
    notes,
    createdAt: new Date().toISOString(),
  };

  const bookings = db.getBookings();
  bookings.unshift(newBooking);
  db.saveBookings(bookings);

  return res.status(201).json({
    cipherCode,
    bookingId: cipherCode,
    data: newBooking,
  });
});

// PATCH /api/bookings/:id
router.patch('/:id', (req, res) => {
  const bookings = db.getBookings();
  const idx = bookings.findIndex((b) => b.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: `Booking '${req.params.id}' not found.` });
  }

  const allowedStatuses = ['Confirmed', 'Chauffeur Dispatched', 'Completed', 'Cancelled'];
  const { status, notes, date, timeSlot } = req.body || {};

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: `Invalid booking status '${status}'.` });
  }

  bookings[idx] = {
    ...bookings[idx],
    ...(status ? { status } : {}),
    ...(notes !== undefined ? { notes } : {}),
    ...(date !== undefined ? { date } : {}),
    ...(timeSlot !== undefined ? { timeSlot } : {}),
    updatedAt: new Date().toISOString(),
  };

  db.saveBookings(bookings);

  return res.json({
    message: 'Reservation status updated.',
    data: bookings[idx],
  });
});

// DELETE /api/bookings/:id
router.delete('/:id', (req, res) => {
  const bookings = db.getBookings();
  const idx = bookings.findIndex((b) => b.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: `Booking '${req.params.id}' not found.` });
  }

  const [removed] = bookings.splice(idx, 1);
  db.saveBookings(bookings);

  return res.json({
    message: `Reservation '${removed.id}' cancelled.`,
    id: removed.id,
  });
});

module.exports = router;
