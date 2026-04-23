/**
 * Viewport presets — toggled via `DEVICE=<name>` env var.
 */
const devices = {
  desktop: { viewportWidth: 1440, viewportHeight: 900 },
  laptop: { viewportWidth: 1280, viewportHeight: 800 },
  tablet: { viewportWidth: 820, viewportHeight: 1180 },
  mobile: { viewportWidth: 390, viewportHeight: 844 },
};

function resolveDevice(raw) {
  const key = String(raw || 'desktop').toLowerCase();
  return { name: key, ...(devices[key] || devices.desktop) };
}

module.exports = { devices, resolveDevice };
