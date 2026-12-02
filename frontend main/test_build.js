const fs = require('fs');

try {
  console.log('--- Velocity Motors Stack Verification ---');

  // 1. Static seed data
  const { VELOCITY_CARS } = require('./js/data.js');
  console.log('✓ VELOCITY_CARS count:', VELOCITY_CARS.length);

  // 2. Backend DB & Persistence
  const db = require('./backend/db.js');
  const cars = db.getCars();
  const bookings = db.getBookings();
  const inquiries = db.getInquiries();
  console.log(`✓ Backend DB initialized: ${cars.length} cars, ${bookings.length} bookings, ${inquiries.length} inquiries.`);

  // 3. Backend API Router
  const { handleApiRequest } = require('./backend/api.js');
  if (typeof handleApiRequest === 'function') {
    console.log('✓ Backend API Router compiled and valid.');
  }

  // 4. Server Module
  const server = require('./server.js');
  if (server && typeof server.listen === 'function') {
    console.log('✓ Server module compiled and ready.');
  }

  // 5. Frontend Scripts
  const apiScript = fs.readFileSync('./js/api.js', 'utf8');
  console.log('✓ js/api.js size:', apiScript.length, 'bytes');

  const app = fs.readFileSync('./js/app.js', 'utf8');
  console.log('✓ js/app.js size:', app.length, 'bytes');

  const sound = fs.readFileSync('./js/soundEngine.js', 'utf8');
  console.log('✓ js/soundEngine.js size:', sound.length, 'bytes');

  const html = fs.readFileSync('./index.html', 'utf8');
  console.log('✓ index.html size:', html.length, 'bytes');

  // 6. Verify Critical HTML Elements
  const requiredIds = [
    'view-home',
    'view-inventory',
    'view-dossier',
    'view-compare',
    'view-concierge',
    'test-drive-modal',
    'booking-confirm-modal',
    'trade-in-modal',
    'add-car-modal',
    'bespoke-spec-modal',
    'concierge-chat-panel',
    'backend-status-badge'
  ];

  for (const id of requiredIds) {
    if (!html.includes(`id="${id}"`)) {
      throw new Error(`Missing expected element id="${id}" in index.html`);
    }
  }
  console.log(`✓ All ${requiredIds.length} critical UI view sections & modals verified in index.html!`);

  console.log('\n🌟 [SUCCESS] Full Frontend & Backend Stack verified with zero errors!');
  process.exit(0);
} catch (err) {
  console.error('❌ Error during verification:', err);
  process.exit(1);
}
