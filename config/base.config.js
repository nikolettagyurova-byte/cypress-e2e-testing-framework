/**
 * Base defaults shared across environments, languages, locations and devices.
 * Kept intentionally small — everything variable lives in the other config files.
 */
module.exports = {
  viewportWidth: 1440,
  viewportHeight: 900,
  video: false,
  screenshotOnRunFailure: true,
  defaultCommandTimeout: 8000,
  pageLoadTimeout: 45000,
  retries: { runMode: 2, openMode: 0 },
};
