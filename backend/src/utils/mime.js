'use strict';

const path = require('path');

/** Extension → MIME type map (no external dependencies). */
const MIME_MAP = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

/**
 * Return MIME type for the given file path based on its extension.
 * Falls back to 'application/octet-stream' for unknown extensions.
 */
function getMime(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_MAP[ext] || 'application/octet-stream';
}

module.exports = { getMime };
