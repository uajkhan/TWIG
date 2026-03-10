'use strict';

/**
 * Back-fills default values for the new style fields on existing board-member entries.
 */
async function backfillBoardMembers(strapi) {
  const members = await strapi.entityService.findMany('api::board-member.board-member', {
    publicationState: 'preview',
  });

  console.log(`Checking ${members.length} board members for back-fill...`);

  for (const member of members) {
    const updates = {};
    
    if (member.photoSize === null || member.photoSize === undefined) {
      updates.photoSize = 120;
    }
    if (member.roleFontSize === null || member.roleFontSize === undefined) {
      updates.roleFontSize = 1.6;
    }
    if (member.roleColor === null || member.roleColor === undefined || member.roleColor === '') {
      updates.roleColor = '#0A4D4E';
    }
    if (member.nameFontSize === null || member.nameFontSize === undefined) {
      updates.nameFontSize = 1.1;
    }

    if (Object.keys(updates).length > 0) {
      console.log(`Updating member ${member.name} (ID: ${member.id}) with defaults.`);
      await strapi.entityService.update('api::board-member.board-member', member.id, {
        data: updates,
      });
    }
  }
}

async function backfillPartners(strapi) {
  const partners = await strapi.entityService.findMany('api::partner.partner', {
    publicationState: 'preview',
  });

  console.log(`Checking ${partners.length} partners for back-fill...`);

  for (const partner of partners) {
    if (partner.logoSize === null || partner.logoSize === undefined) {
      console.log(`Updating partner ${partner.name} (ID: ${partner.id}) with default logoSize.`);
      await strapi.entityService.update('api::partner.partner', partner.id, {
        data: { logoSize: 60 },
      });
    }
  }
}

module.exports = { backfillBoardMembers, backfillPartners };
