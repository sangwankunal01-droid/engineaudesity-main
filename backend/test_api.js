const assert = require('assert');
const http = require('http');
const app = require('./src/app');
const db = require('./src/db/store');

function request(port, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: { 'Content-Type': 'application/json' },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(raw) });
          } catch {
            resolve({ status: res.statusCode, raw });
          }
        });
      }
    );
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  const initialCustomizations = db.getCustomizations();
  const initialInquiries = db.getInquiries();

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();

  try {
    // 1. Health & Stats & Live Telemetry
    const health = await request(port, 'GET', '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.status, 'online');

    const stats = await request(port, 'GET', '/api/stats');
    assert.strictEqual(stats.status, 200);
    assert.ok(stats.data.totalAllocations >= 10);

    const telemetry = await request(port, 'GET', '/api/telemetry/live');
    assert.strictEqual(telemetry.status, 200);
    assert.strictEqual(telemetry.data.data.circuits.length, 3);
    assert.ok(telemetry.data.data.forexRates.EUR_INR);

    // 2. Cars CRUD & Querying
    const carsList = await request(port, 'GET', '/api/cars?limit=3');
    assert.strictEqual(carsList.status, 200);
    assert.strictEqual(carsList.data.data.length, 3);

    const ferrari = await request(port, 'GET', '/api/cars/ferrari-296-gtb');
    assert.strictEqual(ferrari.status, 200);
    assert.strictEqual(ferrari.data.data.power, 830);

    const createdCar = await request(port, 'POST', '/api/cars', {
      name: 'Pagani Utopia Test',
      marque: 'Pagani',
      variant: 'Atelier Carbon',
      priceINR: 95000000,
      power: 864,
    });
    assert.strictEqual(createdCar.status, 201);
    const createdCarId = createdCar.data.data.id;

    const updatedCar = await request(port, 'PUT', `/api/cars/${createdCarId}`, {
      power: 880,
    });
    assert.strictEqual(updatedCar.status, 200);
    assert.strictEqual(updatedCar.data.data.power, 880);

    const deletedCar = await request(port, 'DELETE', `/api/cars/${createdCarId}`);
    assert.strictEqual(deletedCar.status, 200);

    // 3. Bookings Lifecycle
    const createdBooking = await request(port, 'POST', '/api/bookings', {
      carId: 'porsche-911-gt3-rs',
      clientName: 'Test Collector',
      atelier: 'Mumbai BKC Suite',
    });
    assert.strictEqual(createdBooking.status, 201);
    const bookingId = createdBooking.data.cipherCode;
    assert.ok(bookingId.startsWith('VM-MUM-'));

    const patchedBooking = await request(port, 'PATCH', `/api/bookings/${bookingId}`, {
      status: 'Chauffeur Dispatched',
    });
    assert.strictEqual(patchedBooking.status, 200);
    assert.strictEqual(patchedBooking.data.data.status, 'Chauffeur Dispatched');

    const deletedBooking = await request(port, 'DELETE', `/api/bookings/${bookingId}`);
    assert.strictEqual(deletedBooking.status, 200);

    // 4. Inquiries
    const createdInquiry = await request(port, 'POST', '/api/inquiries', {
      type: 'Trade-In Appraisal',
      clientName: 'Test Patron',
      clientEmail: 'patron@atelier.test',
      currentVehicle: '2023 McLaren GT',
      targetCarId: 'ferrari-296-gtb',
    });
    assert.strictEqual(createdInquiry.status, 201);
    const inquiryId = createdInquiry.data.inquiryId;

    const patchedInquiry = await request(port, 'PATCH', `/api/inquiries/${inquiryId}`, {
      status: 'Valuation Approved by Chief Valuer',
    });
    assert.strictEqual(patchedInquiry.status, 200);
    assert.strictEqual(patchedInquiry.data.data.status, 'Valuation Approved by Chief Valuer');

    // 5. Customizations
    const createdSpec = await request(port, 'POST', '/api/customizations', {
      carId: 'ferrari-296-gtb',
      colorName: 'Giallo Modena',
      colorHex: '#f8d308',
    });
    assert.strictEqual(createdSpec.status, 201);
    const specCode = createdSpec.data.specCode;

    const fetchedSpec = await request(port, 'GET', `/api/customizations/${specCode}`);
    assert.strictEqual(fetchedSpec.status, 200);
    assert.strictEqual(fetchedSpec.data.data.colorName, 'Giallo Modena');

    // 6. Financing Calculator
    const finance = await request(port, 'POST', '/api/financing/calculate', {
      vehiclePrice: 54000000,
      downPaymentPercent: 30,
      tenureMonths: 36,
    });
    assert.strictEqual(finance.status, 200);
    assert.strictEqual(finance.data.principalLoanAmount, 37800000);
    assert.ok(finance.data.monthlyEMI > 0);

    // 7. 404 Handling
    const missing = await request(port, 'GET', '/api/cars/non-existent-id');
    assert.strictEqual(missing.status, 404);

    console.log('ALL 14 BACKEND API INTEGRATION ASSERTIONS PASSED!');
  } finally {
    // Restore original inquiries & customizations after test run
    db.saveInquiries(initialInquiries);
    db.saveCustomizations(initialCustomizations);
    server.close();
  }
}

runTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Backend test suite failed:', err);
    process.exit(1);
  });
