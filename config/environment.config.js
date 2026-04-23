/**
 * Base URL matrix: environment x language.
 * The demo SUT (automationexercise.com) is English-only — the FR entry is a
 * placeholder demonstrating how a multi-language target would be wired in.
 * Override with `ENVIRONMENT=stage LANGUAGE=FR npm run cy:run`.
 */
const baseUrls = {
  production: {
    EN: 'https://automationexercise.com',
    FR: 'https://automationexercise.com/fr', // placeholder — real FR build would live elsewhere
  },
  stage: {
    EN: 'https://automationexercise.com',
    FR: 'https://automationexercise.com/fr',
  },
};

function resolveBaseUrl({ environment, language }) {
  const env = baseUrls[environment] || baseUrls.production;
  return env[language] || env.EN;
}

module.exports = { baseUrls, resolveBaseUrl };
