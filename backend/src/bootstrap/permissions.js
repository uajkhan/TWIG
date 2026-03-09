'use strict';

/**
 * Declarative public-role permission grants.
 *
 * On every Strapi boot this module ensures the Public role has
 * the listed permissions.  The check is idempotent — existing
 * permissions are never duplicated.
 */

/** Actions the Public role should be allowed to perform. */
const PUBLIC_PERMISSIONS = [
  { api: 'board-member',        actions: ['find', 'findOne'] },
  { api: 'event',               actions: ['find', 'findOne'] },
  { api: 'partner',             actions: ['find', 'findOne'] },
  { api: 'page',                actions: ['find', 'findOne'] },
  { api: 'contact-submission',  actions: ['create'] },
];

/**
 * Ensure every entry in PUBLIC_PERMISSIONS exists for the Public role.
 */
async function ensurePublicPermissions(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    console.warn('[PERMS] Public role not found — skipping.');
    return;
  }

  for (const { api, actions } of PUBLIC_PERMISSIONS) {
    for (const action of actions) {
      const fullAction = `api::${api}.${api}.${action}`;

      const exists = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: fullAction, role: publicRole.id } });

      if (!exists) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { action: fullAction, role: publicRole.id, enabled: true },
        });
        console.log(`[PERMS] ✓ Granted public access: ${fullAction}`);
      }
    }
  }
}

module.exports = { ensurePublicPermissions };
