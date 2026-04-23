/**
 * Geolocation matrix — used by `cy.setGeolocation()` to stub common
 * country-detection headers (Cloudflare's `cf-ipcountry` and
 * `X-Geoip2-Country-Code`) on outbound requests to the SUT host.
 */
const supported = {
  GB: { countryCode: 'GB', acceptLanguage: 'en-GB,en;q=0.9' },
  FR: { countryCode: 'FR', acceptLanguage: 'fr-FR,fr;q=0.9,en;q=0.8' },
  DE: { countryCode: 'DE', acceptLanguage: 'de-DE,de;q=0.9,en;q=0.8' },
  BG: { countryCode: 'BG', acceptLanguage: 'bg-BG,bg;q=0.9,en;q=0.8' },
  US: { countryCode: 'US', acceptLanguage: 'en-US,en;q=0.9' },
};

function resolveLocation(raw) {
  const code = String(raw || 'GB').toUpperCase();
  return supported[code] ? { code, ...supported[code] } : { code: 'GB', ...supported.GB };
}

module.exports = { supported, resolveLocation };
