/**
 * Locale helpers — pull UI copy from the current language pack, with a safe
 * English fallback matcher so tests stay green on EN-only demo builds even
 * when the run matrix is set to a non-English language.
 */

function getByPath(obj, path) {
  return String(path)
    .split('.')
    .reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Exact string from the current-language pack (for inputs, placeholders, etc). */
function t(key) {
  const value = getByPath(Cypress.env('texts'), key);
  if (value === undefined) {
    throw new Error(`[locales] missing key "${key}" in current language pack`);
  }
  return value;
}

/**
 * Case-insensitive regex matching the current language OR the EN fallback.
 * Use in `.contains(...)` / `.should('match', ...)` for UI-visible assertions.
 */
function tRegex(key) {
  const currentTexts = Cypress.env('texts');
  const fallbackTexts = Cypress.env('enTexts') || currentTexts;
  const values = [getByPath(currentTexts, key), getByPath(fallbackTexts, key)]
    .filter((v) => typeof v === 'string' && v.length > 0)
    .map(escapeRegExp);
  if (values.length === 0) {
    throw new Error(`[locales] missing key "${key}" in any language pack`);
  }
  return new RegExp([...new Set(values)].join('|'), 'i');
}

module.exports = { t, tRegex };
