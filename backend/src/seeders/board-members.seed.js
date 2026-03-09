'use strict';

const path = require('path');

const FRONTEND_DIR = '/frontend';
const DATA_DIR = path.join(FRONTEND_DIR, 'src', 'data');
const ASSETS_DIR = path.join(FRONTEND_DIR, 'src', 'assets');

module.exports = {
  name: 'Board Members',
  contentType: 'api::board-member.board-member',
  jsonPath: path.join(DATA_DIR, 'board-members-seed.json'),
  searchDirs: [
    ASSETS_DIR,
    path.join(ASSETS_DIR, 'members'),
    path.join(ASSETS_DIR, 'new'),
  ],

  /**
   * Map a raw JSON record to Strapi fields + media attachments.
   */
  mapEntry(raw, index) {
    return {
      label: raw.name,
      data: {
        name: raw.name,
        role: raw.role,
        bio: raw.bio || '',
        order: index + 1,
      },
      singleMedia: raw.photo
        ? [{ fieldName: 'photo', fileName: raw.photo }]
        : [],
    };
  },
};
