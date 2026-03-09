'use strict';

const fs = require('fs');
const { findImageFile, uploadFile } = require('../utils/upload');

/**
 * Generic seed runner.
 *
 * Each seeder is an object:
 *   {
 *     name:        string,           — human-readable label (for logs)
 *     contentType: string,           — Strapi UID, e.g. 'api::event.event'
 *     jsonPath:    string,           — absolute path to the JSON data file
 *     searchDirs:  string[],         — directories to search for images
 *     mapEntry:    (raw, index) => { data, singleMedia?, multiMedia? }
 *   }
 *
 * `mapEntry` must return:
 *   - data:         plain field values (no media)
 *   - singleMedia:  { fieldName, fileName }[]   — single-file media fields
 *   - multiMedia:   { fieldName, fileNames }[]   — multi-file media fields
 */

/**
 * Run all provided seeders sequentially.
 */
async function runSeeders(strapi, seeders) {
  for (const seeder of seeders) {
    await runOne(strapi, seeder);
  }
}

/**
 * Run a single seeder.
 */
async function runOne(strapi, seeder) {
  const { name, contentType, jsonPath, searchDirs, mapEntry } = seeder;

  console.log(`\n=== Seeding ${name} ===`);

  // Check JSON exists
  if (!fs.existsSync(jsonPath)) {
    console.log(`  ${name}: JSON not found at ${jsonPath} — skipping.`);
    return;
  }

  // Duplicate guard
  const existing = await strapi.documents(contentType).findMany();
  if (existing.length > 0) {
    console.log(`  Already ${existing.length} ${name} in DB.`);
    if (process.env.FORCE_SEED === 'true') {
      console.log(`  FORCE_SEED=true: Deleting existing ${name} entries...`);
      for (const item of existing) {
        await strapi.documents(contentType).delete({ documentId: item.documentId });
      }
    } else {
      console.log(`  Skipping ${name}. (Use FORCE_SEED=true to overwrite)`);
      return;
    }
  }

  const records = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  for (let i = 0; i < records.length; i++) {
    const mapped = mapEntry(records[i], i);
    console.log(`  Processing: ${mapped.label || `#${i + 1}`}`);

    // 1) Create entry (text fields only)
    const entry = await strapi.documents(contentType).create({
      data: mapped.data,
      status: 'published',
    });

    // 2) Attach single-file media (e.g. photo)
    if (mapped.singleMedia) {
      for (const { fieldName, fileName } of mapped.singleMedia) {
        const filePath = findImageFile(fileName, searchDirs);
        const uploaded = await uploadFile(strapi, filePath, fileName);
        if (uploaded) {
          await strapi.documents(contentType).update({
            documentId: entry.documentId,
            data: { [fieldName]: uploaded.id },
            status: 'published',
          });
        }
      }
    }

    // 3) Attach multi-file media (e.g. images[])
    if (mapped.multiMedia) {
      for (const { fieldName, fileNames } of mapped.multiMedia) {
        const ids = [];
        for (const fn of fileNames) {
          const filePath = findImageFile(fn, searchDirs);
          const uploaded = await uploadFile(strapi, filePath, fn);
          if (uploaded) ids.push(uploaded.id);
        }
        if (ids.length) {
          await strapi.documents(contentType).update({
            documentId: entry.documentId,
            data: { [fieldName]: ids },
            status: 'published',
          });
        }
      }
    }

    console.log(`  ✓ Created: ${mapped.label || `#${i + 1}`}`);
  }
}

module.exports = { runSeeders };
