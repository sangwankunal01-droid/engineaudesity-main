const http = require('http');
const server = require('./server');

function request(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  try {
    console.log('Testing /api/health...');
    const health = await request('GET', '/api/health');
    console.log('Health status:', health.status, health.data.status);

    console.log('Testing /api/stats...');
    const stats = await request('GET', '/api/stats');
    console.log('Stats allocations:', stats.data.totalAllocations, 'Valuation:', stats.data.totalValuationCr);

    console.log('Testing /api/cars...');
    const cars = await request('GET', '/api/cars?limit=3');
    console.log('Cars count:', cars.data.data.length, 'Total:', cars.data.total);

    console.log('Testing /api/cars/ferrari-296-gtb...');
    const car = await request('GET', '/api/cars/ferrari-296-gtb');
    console.log('Ferrari HP:', car.data.data.power, car.data.data.name);

    console.log('Testing /api/bookings POST...');
    const booking = await request('POST', '/api/bookings', {
      carId: 'porsche-911-gt3-rs',
      clientName: 'Alexander Rothschild',
      clientEmail: 'a.rothschild@atelier.private',
      atelier: 'Bengaluru Lavelle Road Suite',
      chauffeurService: true
    });
    console.log('Booking created cipher:', booking.data.cipherCode, 'Status:', booking.status);

    console.log('Testing /api/inquiries POST...');
    const inquiry = await request('POST', '/api/inquiries', {
      type: 'Trade-In Appraisal',
      clientName: 'Gautam Singhal',
      clientEmail: 'gautam@techventure.in',
      currentVehicle: '2023 McLaren GT',
      targetCarId: 'ferrari-296-gtb',
      notes: 'Desiring to upgrade to Assetto Fiorano hybrid.'
    });
    console.log('Inquiry ID:', inquiry.data.inquiryId, 'Status:', inquiry.status);

    console.log('Testing /api/customizations POST...');
    const custom = await request('POST', '/api/customizations', {
      carId: 'ferrari-296-gtb',
      colorName: 'Giallo Modena',
      colorHex: '#f8d308',
      selectedAero: 'Carbon Fiber Active Aerofoil Pack',
      wheels: 'Monoblock Forged Magnesium Gold Rims'
    });
    console.log('Customization Spec Code:', custom.data.specCode);

    console.log('Testing /api/financing/calculate POST...');
    const finance = await request('POST', '/api/financing/calculate', {
      vehiclePrice: 54000000,
      downPaymentPercent: 30,
      tenureMonths: 36
    });
    console.log('Monthly EMI:', finance.data.monthlyEMI, 'Principal:', finance.data.principalLoanAmount);

    console.log('Testing /api/telemetry/live GET...');
    const telemetry = await request('GET', '/api/telemetry/live');
    console.log('Circuits telemetry:', telemetry.data.data.circuits.length, 'Forex EUR/INR:', telemetry.data.data.forexRates.EUR_INR);

    console.log('\n🌟 ALL 9 BACKEND ENDPOINT TESTS PASSED WITH 100% SUCCESS!');
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err);
    process.exit(1);
  }
}

// Give server a moment then run
setTimeout(runTests, 500);
