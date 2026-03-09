'use strict';

const fs = require('fs');
const path = require('path');
const { getMime } = require('./mime');

/**
 * Search for an image file across the given directories.
 * Returns the full path of the first match, or null.
 *
 * @param {string}   fileName   - e.g. "board3.png"
 * @param {string[]} searchDirs - absolute directory paths to check
 * @returns {string|null}
 */
function findImageFile(fileName, searchDirs) {
  for (const dir of searchDirs) {
    const fullPath = path.join(dir, fileName);
    if (fs.existsSync(fullPath)) return fullPath;
  }
  return null;
}

/**
 * Upload a single file to the Strapi media library.
 *
 * @param {object} strapi   - bootstrapped Strapi instance
 * @param {string} filePath - absolute path to the file on disk
 * @param {string} fileName - display name (used as alt text too)
 * @returns {Promise<object|null>}   - uploaded file object (with `.id`), or null on failure
 */
async function uploadFile(strapi, filePath, fileName) {
  if (!filePath || filePath === 'null' || filePath === 'undefined' || !fs.existsSync(filePath)) {
    console.warn(`  [SKIP] Image not found or invalid: ${fileName}`);
    return null;
  }

  try {
    const stat = fs.statSync(filePath);
    const mimeType = getMime(filePath);
    const fileBuffer = fs.readFileSync(filePath);

    // Strapi 5 programmatic upload expects an object that mimics a formidable/multipart file
    const fileObj = {
      filepath: filePath, 
      originalFilename: fileName, // Strapi 5 uses this for name/ext detection
      mimetype: mimeType,       // Strapi 5 uses this for mime detection
      size: stat.size,
      getStream: () => fs.createReadStream(filePath),
    };

    const [uploaded] = await strapi
      .plugin('upload')
      .service('upload')
      .upload({
        data: {
          fileInfo: {
            name: fileName,
            alternativeText: fileName,
            caption: '',
          },
        },
        files: fileObj,
      });

    if (uploaded) {
      console.log(`  [UPLOAD] ${fileName} → id ${uploaded.id}`);
      return uploaded;
    }
  } catch (err) {
    console.error(`  [ERROR] Internal upload failure for ${fileName}:`, err.message);
    console.error(err.stack);
  }

  return null;
}

module.exports = { findImageFile, uploadFile };
