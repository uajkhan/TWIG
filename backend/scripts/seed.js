'use strict';

/**
 * Manual seed script.
 * Runs the Strapi bootstrap logic without starting the full HTTP server.
 */
async function seed() {
  process.env.SEED = 'true';
  // Allow overriding from command line arg or keep existing env
  if (process.argv.includes('--force')) process.env.FORCE_SEED = 'true';
  
  const strapi = require('@strapi/strapi');
  const app = strapi.createStrapi();
  await app.load();
  
  // Bootstrap already runs automatically during .load() in Strapi 5 
  // if integrated into src/index.js.
  
  console.log('Seed process finished.');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
