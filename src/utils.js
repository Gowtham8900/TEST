const { version } = require('../package.json');

function getAppInfo() {
  return {
    version,
    timestamp: new Date().toISOString(),
  };
}

function formatMessage(msg) {
  if (typeof msg !== 'string') throw new TypeError('msg must be a string');
  return msg.trim();
}

module.exports = { getAppInfo, formatMessage };
