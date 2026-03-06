const http = require('http');
const { getAppInfo, formatMessage } = require('./utils');

const PORT = process.env.PORT || 3000;
const ENV = process.env.APP_ENV || 'development';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', env: ENV, ...getAppInfo() }));
    return;
  }

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: formatMessage('Hello from Trunk-Based Dev!'), env: ENV }));
    return;
  }

  if (req.url === '/ping') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ pong: true, uptime: process.uptime() }));
    return;
  }

  if (req.url === '/version') {
    const { version, timestamp } = getAppInfo();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ version, timestamp }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${ENV} environment`);
  });
}

module.exports = server;
