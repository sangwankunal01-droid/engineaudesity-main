const crypto = require('crypto');
const express = require('express');
const db = require('../db/store');

const router = express.Router();

// POST /api/customizations
router.post('/', (req, res) => {
  const {
    carId,
    carName = '',
    colorName = 'Atelier Bespoke Livery',
    colorHex = '#d4af37',
    selectedAero = 'Carbon Fiber Active Aerofoil Pack',
    wheels = 'Monoblock Forged Magnesium Gold Rims',
  } = req.body || {};

  if (!carId) {
    return res.status(400).json({ error: 'carId is required.' });
  }

  const codeSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  const specCode = `VM-SPEC-${codeSuffix}`;

  const record = {
    carId,
    carName,
    colorName,
    colorHex,
    selectedAero,
    wheels,
    specCode,
    createdAt: new Date().toISOString(),
  };

  const customizations = db.getCustomizations();
  customizations[specCode] = record;
  db.saveCustomizations(customizations);

  return res.status(201).json({
    specCode,
    data: record,
  });
});

// GET /api/customizations/:code
router.get('/:code', (req, res) => {
  const customizations = db.getCustomizations();
  const record = customizations[req.params.code];
  if (!record) {
    return res.status(404).json({ error: `Specification '${req.params.code}' not found.` });
  }
  return res.json({ data: record });
});

module.exports = router;
