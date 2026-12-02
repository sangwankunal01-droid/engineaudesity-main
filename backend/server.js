const env = require('./src/config/env');
const app = require('./src/app');

const PORT = env.PORT;

const server = app.listen(PORT, () => {
  console.log('=======================================================');
  console.log('  Velocity Motors Atelier Backend Server is LIVE');
  console.log(`  Access URL:  http://localhost:${PORT}`);
  console.log(`  API Health:  http://localhost:${PORT}/api/health`);
  console.log(`  Telemetry:   http://localhost:${PORT}/api/telemetry/live`);
  console.log('=======================================================');
});

module.exports = server;
