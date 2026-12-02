const express = require('express');
const db = require('../db/store');

const router = express.Router();

// GET /api/inquiries
router.get('/', (req, res) => {
  const inquiries = db.getInquiries();
  inquiries.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  res.json({
    data: inquiries,
    total: inquiries.length,
  });
});

// POST /api/inquiries
router.post('/', (req, res) => {
  const {
    type = 'Trade-In Appraisal',
    clientName,
    clientEmail,
    clientPhone = 'Confidential',
    currentVehicle = 'None',
    mileage = 'N/A',
    targetCarId = '',
    notes = '',
  } = req.body || {};

  if (!clientName || !clientEmail) {
    return res.status(400).json({ error: 'clientName and clientEmail are required.' });
  }

  const cars = db.getCars();
  const targetCar = cars.find((c) => c.id === targetCarId);
  const inquiryId = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;

  const newInquiry = {
    id: inquiryId,
    type,
    clientName,
    clientEmail,
    clientPhone,
    currentVehicle,
    mileage,
    targetCarId,
    targetCarName: targetCar ? targetCar.name : '',
    notes,
    status: 'Pending Atelier Review',
    createdAt: new Date().toISOString(),
  };

  const inquiries = db.getInquiries();
  inquiries.unshift(newInquiry);
  db.saveInquiries(inquiries);

  return res.status(201).json({
    inquiryId,
    data: newInquiry,
  });
});

// PATCH /api/inquiries/:id
router.patch('/:id', (req, res) => {
  const inquiries = db.getInquiries();
  const idx = inquiries.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: `Inquiry '${req.params.id}' not found.` });
  }

  const { status, notes } = req.body || {};
  inquiries[idx] = {
    ...inquiries[idx],
    ...(status ? { status } : {}),
    ...(notes !== undefined ? { notes } : {}),
    updatedAt: new Date().toISOString(),
  };

  db.saveInquiries(inquiries);

  return res.json({
    message: 'Inquiry updated.',
    data: inquiries[idx],
  });
});

module.exports = router;
