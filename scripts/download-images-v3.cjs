#!/usr/bin/env node
/**
 * Download authentic, licensed images from Wikimedia Commons for articles
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, '..', 'public', 'media', 'articles');
const IMAGE_MAP_FILE = path.join(IMAGES_DIR, 'image-map.json');

const CATEGORY_SEARCH_TERMS = {
  'Aktualno': ['Slovenia parliament', 'Ljubljana cityscape', 'Slovenia government building'],
  'Kultura': ['Slovenia castle', 'Ljubljana museum', 'Slovenian church', 'Slovenian architecture'],
  'Zabava': ['Metelkova Ljubljana', 'K4 club Ljubljana', 'Slovenian nightlife', 'Slovenian music festival'],
  'Šport': ['Slovenia cycling', 'Planica ski jumping', 'Slovenian football', 'Ljubljana marathon'],
  'Weekend': ['Lake Bled', 'Slovenian vineyard', 'Slovenian countryside', 'Slovenian traditional food'],
  'Dogodki': ['Ljubljana festival', 'Slovenian concert', 'Slovenian exhibition', 'Slovenian event'],
  'Kolesarstvo': ['Slovenia cycling path', 'Slovenian gravel bike', 'Ljubljana cyclist'],
  'Dediščina': ['Slovenian castle', 'Ljubljana old town', 'Slovenian monastery', 'Slovenian heritage'],
  'Sezonsko': ['Lake Bled winter', 'Slovenian autumn landscape', 'Slovenian spring flowers', 'Slovenian summer'],
  'Gore & traili': ['Triglav mountain', 'Julian Alps Slovenia', 'Slovenian hiking trail', 'Slovenian mountain hut'],
  'Gourmet': ['Slovenian cuisine', 'Slovenian traditional food', 'Slovenian wine', 'Slovenian restaurant'],
  'Vodniki': ['Slovenia travel guide', 'Ljubljana tourist', 'Slovenian nature park', 'Postojna cave'],
};

const ALLOWED_LICENSES = [
  'CC BY', 'CC BY-SA', 'CC0', 'Public domain', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 4.0',
  'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0'
];

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

let imageMap = {};
if (fs.existsSync(IMAGE_MAP_FILE)) {
  imageMap = JSON.parse(fs.readFileSync(IMAGE_MAP_FILE, 'utf-8'));
}

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'BlogLab/1.0 (https://bloglab.eu/)',
        'Accept': 'application/json',
      }
    };
    https.get(url, options, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        try {
          const data = Buffer.concat(chunks).toString('utf8');
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function searchWikimediaCommons(query, limit = 5) {
  const encodedQuery = encodeURIComponent(query);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodedQuery}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1200&format=json&origin=*`;
  return httpGet(url);
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'BlogLab/1.0 (https://bloglab.eu/)',
      }
    };
    const file = fs.createWriteStream(filepath);
    https.get(url, options, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => file.close(resolve));
      file.on('error', (err) => {
        fs.unlink(filepath, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

function isLicenseAllowed(license) {
  return ALLOWED_LICENSES.some(l => license.includes(l));
}

async function main() {
  console.log('Starting image download for categories...');

  const categories = Object.keys(CATEGORY_SEARCH_TERMS);
  let downloaded = 0;
  let skipped = 0;

  for (const category of categories) {
    console.log(`\nProcessing category: ${category}`);
    const terms = CATEGORY_SEARCH_TERMS[category];

    for (const term of terms) {
      if (downloaded >= 25) break;

      console.log(`  Searching: ${term}`);
      try {
        const data = await searchWikimediaCommons(term, 3);
        const pages = data.query?.pages || {};

        for (const pageId in pages) {
          if (downloaded >= 25) break;

          const page = pages[pageId];
          const info = page.imageinfo?.[0];
          if (!info) continue;

          const mime = info.mime;
          if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) continue;

          const metadata = info.extmetadata || {};
          const license = metadata.LicenseShortName?.value || '';
          const licenseUrl = metadata.LicenseUrl?.value || '';

          if (!isLicenseAllowed(license) && !licenseUrl.includes('creativecommons.org/publicdomain')) continue;

          const author = metadata.Artist?.value || 'Wikimedia Commons';
          const description = metadata.ImageDescription?.value || page.title.replace('File:', '').replace(/\.[^.]+$/, '');
          const credit = `${author} · Wikimedia Commons · ${license}`;

          // Generate filename
          const ext = path.extname(new URL(info.thumburl || info.url).pathname) || '.jpg';
          const safeTitle = page.title.replace(/[^a-z0-9]/gi, '-').toLowerCase().substring(0, 50);
          const filename = `${category.toLowerCase().replace(/[^a-z0-9]/gi, '-')}-${safeTitle}${ext}`;
          const filepath = path.join(IMAGES_DIR, filename);

          if (fs.existsSync(filepath)) {
            console.log(`    Skipping (exists): ${filename}`);
            skipped++;
            continue;
          }

          try {
            console.log(`    Downloading: ${filename}`);
            await downloadImage(info.thumburl || info.url, filepath);

            imageMap[category] = imageMap[category] || [];
            imageMap[category].push({
              filename,
              url: `/media/articles/${filename}`,
              alt: description.substring(0, 200),
              caption: credit,
              sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(' ', '_'))}`,
              category,
              searchTerm: term,
            });

            downloaded++;
            console.log(`    ✓ Saved: ${filename}`);

            await new Promise(r => setTimeout(r, 300));
          } catch (err) {
            console.error(`    ✗ Failed: ${err.message}`);
          }
        }
      } catch (err) {
        console.error(`  Search failed: ${err.message}`);
      }
    }
  }

  fs.writeFileSync(IMAGE_MAP_FILE, JSON.stringify(imageMap, null, 2), 'utf-8');
  console.log(`\nDone! Downloaded: ${downloaded}, Skipped: ${skipped}`);
  console.log(`Image map saved to: ${IMAGE_MAP_FILE}`);
}

main().catch(console.error);