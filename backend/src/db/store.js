const fs = require('fs');
const path = require('path');
const env = require('../config/env');

const BACKEND_ROOT = path.join(__dirname, '..', '..');
const DATA_DIR = path.isAbsolute(env.DATA_DIR)
  ? env.DATA_DIR
  : path.resolve(BACKEND_ROOT, env.DATA_DIR);

const FILES = {
  cars: path.join(DATA_DIR, 'cars.json'),
  bookings: path.join(DATA_DIR, 'bookings.json'),
  inquiries: path.join(DATA_DIR, 'inquiries.json'),
  customizations: path.join(DATA_DIR, 'customizations.json'),
};

const DEFAULT_DATA = {
  cars: [],
  bookings: [],
  inquiries: [],
  customizations: {},
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJson(key) {
  ensureDataDir();
  const filePath = FILES[key];
  if (!fs.existsSync(filePath)) {
    writeJson(key, DEFAULT_DATA[key]);
    return structuredClone(DEFAULT_DATA[key]);
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[DB] Failed reading ${key}.json:`, err.message);
    return structuredClone(DEFAULT_DATA[key]);
  }
}

function writeJson(key, data) {
  ensureDataDir();
  const filePath = FILES[key];
  const tempPath = `${filePath}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, filePath);
}

module.exports = {
  // Cars
  getCars: () => readJson('cars'),
  saveCars: (cars) => writeJson('cars', cars),

  // Bookings
  getBookings: () => readJson('bookings'),
  saveBookings: (bookings) => writeJson('bookings', bookings),

  // Inquiries
  getInquiries: () => readJson('inquiries'),
  saveInquiries: (inquiries) => writeJson('inquiries', inquiries),

  // Bespoke Customizations
  getCustomizations: () => readJson('customizations'),
  saveCustomizations: (customizations) => writeJson('customizations', customizations),
};
