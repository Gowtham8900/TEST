const { describe, it } = require('node:test');
const assert = require('node:assert');
const { formatMessage, getAppInfo } = require('../src/utils');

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
