'use strict';

const path = require('path');

const FRONTEND_DIR = '/frontend';
const DATA_DIR = path.join(FRONTEND_DIR, 'src', 'data');
const ASSETS_DIR = path.join(FRONTEND_DIR, 'src', 'assets');

module.exports = {
  name: 'Events',
  contentType: 'api::event.event',
  jsonPath: path.join(DATA_DIR, 'events.json'),
  searchDirs: [
    ASSETS_DIR,
    path.join(ASSETS_DIR, 'events'),
    path.join(ASSETS_DIR, 'new'),
  ],

  /**
   * Map a raw JSON record to Strapi fields + media attachments.
   */
  mapEntry(raw) {
    return {
      label: raw.title,
      data: {
        title: raw.title,
        date: raw.date || '',
        location: raw.location || '',
        summary: raw.summary || '',
      },
      multiMedia:
        raw.images && raw.images.length
          ? [{ fieldName: 'images', fileNames: raw.images }]
          : [],
    };
  },
};
