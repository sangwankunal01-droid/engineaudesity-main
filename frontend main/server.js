const http = require('http');
const fs = require('fs');
const path = require('path');
const { handleApiRequest } = require('./backend/api');

const PORT = process.env.PORT || 3000;

const MIME = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

const server = http.createServer(async (req, res) => {
  // Check if API route
  if (req.url.startsWith('/api/') || req.url === '/api') {
    return handleApiRequest(req, res);
  }

  // Static file serving
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  const fullPath = path.normalize(path.join(__dirname, reqPath));

  // Security check to prevent path traversal
  if (!fullPath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('403 Forbidden');
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    
    // Add cache headers for assets, no-cache for index.html
    const headers = {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN'
    };
    if (ext === '.html') {
      headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
    } else {
      headers['Cache-Control'] = 'public, max-age=86400';
    }

    res.writeHead(200, headers);
    fs.createReadStream(fullPath).pipe(res);
  } else {
    // If not found, check if index.html can be served for SPA fallback
    const indexPath = path.join(__dirname, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=UTF-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      fs.createReadStream(indexPath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found: ' + reqPath);
    }
  }
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`  🏎️  Velocity Motors Atelier Server is LIVE           `);
  console.log(`  Access URL:  http://localhost:${PORT}                 `);
  console.log(`  API Health:  http://localhost:${PORT}/api/health      `);
  console.log(`  Telemetry:   http://localhost:${PORT}/api/telemetry/live`);
  console.log(`=======================================================`);
});

module.exports = server;
