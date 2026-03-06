const { describe, it } = require('node:test');
const assert = require('node:assert');
const { formatMessage, getAppInfo } = require('../src/utils');
const http = require('http');
const app = require('../src/app');

describe('formatMessage', () => {
  it('returns trimmed string', () => {
    assert.strictEqual(formatMessage('  hello  '), 'hello');
  });

  it('throws on non-string input', () => {
    assert.throws(() => formatMessage(42), TypeError);
  });
});

describe('getAppInfo', () => {
  it('returns version and timestamp', () => {
    const info = getAppInfo();
    assert.ok(typeof info.version === 'string');
    assert.ok(typeof info.timestamp === 'string');
  });
});

describe('GET /ping', () => {
  it('returns pong and uptime', (_, done) => {
    const server = app.listen(0, () => {
      const port = server.address().port;
      http.get(`http://localhost:${port}/ping`, (res) => {
        let body = '';
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
          const data = JSON.parse(body);
          assert.strictEqual(data.pong, true);
          assert.ok(typeof data.uptime === 'number');
          server.close(done);
        });
      });
    });
  });
});

describe('GET /version', () => {
  it('returns version and timestamp as JSON', (_, done) => {
    const server = app.listen(0, () => {
      const port = server.address().port;
      http.get(`http://localhost:${port}/version`, (res) => {
        let body = '';
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
          const data = JSON.parse(body);
          assert.ok(typeof data.version === 'string');
          assert.ok(typeof data.timestamp === 'string');
          server.close(done);
        });
      });
    });
  });
});
