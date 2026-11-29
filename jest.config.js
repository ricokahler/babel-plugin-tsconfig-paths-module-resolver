// jest.config.js
/** @type {import('@jest/types').Config.InitialOptions} */
const config = {
  clearMocks: true,
  snapshotFormat: { escapeString: true, printBasicPrototype: true },
};

module.exports = config;
