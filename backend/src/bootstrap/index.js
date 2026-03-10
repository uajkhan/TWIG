'use strict';

const { ensurePublicPermissions } = require('./permissions');
const { runSeeders } = require('./seeder');

// Seed definitions — add new seeders here to seed more content types.
const boardMembersSeed = require('../seeders/board-members.seed');
const eventsSeed = require('../seeders/events.seed');
const partnersSeed = require('../seeders/partners.seed');

const ALL_SEEDERS = [boardMembersSeed, eventsSeed, partnersSeed];

/**
 * Main bootstrap function called from src/index.js.
 *
 * 1. Always ensures public API permissions are configured (idempotent).
 * 2. Seeds the database when the SEED env var is set to "true".
 */
const { backfillBoardMembers, backfillPartners } = require('./backfill-board-members');

async function bootstrap(strapi) {
  await ensurePublicPermissions(strapi);
  await backfillBoardMembers(strapi);
  await backfillPartners(strapi);

  if (process.env.SEED !== 'true') return;

  console.log('\n🌱 SEED=true detected — running data seeder…\n');

  try {
    await runSeeders(strapi, ALL_SEEDERS);
    console.log('\n✅ Seeding completed successfully!\n');
  } catch (err) {
    console.error('\n❌ Seeding failed:', err);
  }
}

module.exports = { bootstrap };
