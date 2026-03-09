'use strict';

const path = require('path');

const FRONTEND_DIR = '/frontend';
const DATA_DIR = path.join(FRONTEND_DIR, 'src', 'data');
const ASSETS_DIR = path.join(FRONTEND_DIR, 'src', 'assets');

module.exports = {
  name: 'Partners',
  contentType: 'api::partner.partner',
  jsonPath: path.join(DATA_DIR, 'partners-seed.json'),
  searchDirs: [
    ASSETS_DIR,
    path.join(ASSETS_DIR, 'partners'),
  ],

  /**
   * Map a raw JSON record to Strapi fields + media attachments.
   */
  mapEntry(raw, index) {
    return {
      label: raw.name,
      data: {
        name: raw.name,
        order: index + 1,
      },
      singleMedia: raw.logo
        ? [{ fieldName: 'logo', fileName: raw.logo }]
        : [],
    };
  },
};
