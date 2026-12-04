#!/usr/bin/env node
/**
 * Download authentic, licensed images from Wikimedia Commons for articles
 * Uses Wikimedia API to find relevant images with proper licenses
 */

const https = require('https');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const IMAGES_DIR = path.join(__dirname, '..', 'public', 'media', 'articles');
const IMAGE_MAP_FILE = path.join(IMAGES_DIR, 'image-map.json');

// Category to Wikimedia Commons search terms
const CATEGORY_SEARCH_TERMS = {
  'Aktualno': ['Slovenia news', 'Ljubljana city', 'Slovenian parliament', 'Slovenia government'],
  'Kultura': ['Slovenia culture', 'Slovenian heritage', 'Ljubljana museum', 'Slovenian castle', 'Slovenia architecture'],
  'Zabava': ['Slovenia nightlife', 'Ljubljana club', 'Slovenian music festival', 'Metelkova', 'K4 club Ljubljana'],
  'Šport': ['Slovenia sport', 'Slovenian cycling', 'Ljubljana marathon', 'Slovenian football', 'Planica ski jumping'],
  'Weekend': ['Slovenia travel', 'Lake Bled', 'Slovenian countryside', 'Slovenia wine', 'Slovenian food'],
  'Dogodki': ['Slovenia events', 'Ljubljana festival', 'Slovenian concert', 'Slovenia exhibition'],
  'Kolesarstvo': ['Slovenia cycling', 'Slovenian bike path', 'Ljubljana cyclist', 'Slovenian gravel cycling'],
  'Dediščina': ['Slovenia castle', 'Slovenian heritage', 'Ljubljana old town', 'Slovenian monastery', 'Slovenian church'],
  'Sezonsko': ['Slovenia seasons', 'Slovenian autumn', 'Lake Bled winter', 'Slovenian spring', 'Slovenian summer'],
  'Gore & traili': ['Slovenian mountains', 'Triglav', 'Slovenian hiking', 'Julian Alps', 'Slovenian trail'],
  'Gourmet': ['Slovenian cuisine', 'Slovenian food', 'Slovenian wine', 'Traditional Slovenian dish', 'Slovenian restaurant'],
  'Vodniki': ['Slovenia travel guide', 'Ljubljana tourist', 'Slovenian nature park', 'Slovenian lake', 'Slovenian cave'],
};

// Wikimedia Commons license filter
const ALLOWED_LICENSES = [
  'CC BY', 'CC BY-SA', 'CC0', 'Public domain', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 4.0',
  'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0'
];

// Ensure directory exists
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Load existing image map
let imageMap = {};
if (fs.existsSync(IMAGE_MAP_FILE)) {
  imageMap = JSON.parse(fs.readFileSync(IMAGE_MAP_FILE, 'utf-8'));
}

function searchWikimediaCommons(query, limit = 10) {
  return new Promise((resolve, reject) => {
    const encodedQuery = encodeURIComponent(query);
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodedQuery}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1200&format=json&origin=*`;

    https.get(url, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        try {
          const data = Buffer.concat(chunks).toString('utf8');
          const json = JSON.parse(data);
          const pages = json.query?.pages || {};
          const results = [];

          for (const pageId in pages) {
            const page = pages[pageId];
            const info = page.imageinfo?.[0];
            if (!info) continue;

            const mime = info.mime;
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) continue;

            const metadata = info.extmetadata || {};
            const license = metadata.LicenseShortName?.value || '';
            const licenseUrl = metadata.LicenseUrl?.value || '';

            // Check if license is allowed
            const isAllowed = ALLOWED_LICENSES.some(l => license.includes(l)) || licenseUrl.includes('creativecommons.org/publicdomain');
            if (!isAllowed) continue;

            const author = metadata.Artist?.value || 'Wikimedia Commons';
            const description = metadata.ImageDescription?.value || page.title.replace('File:', '').replace(/\.[^.]+$/, '');
            const credit = `${author} · Wikimedia Commons · ${license}`;

            results.push({
              title: page.title,
              url: info.thumburl || info.url,
              description: description.substring(0, 200),
              author,
              license,
              credit,
              sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(' ', '_'))}`,
            });
          }

          resolve(results);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (response) => {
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

async function main() {
  console.log('Starting image download for categories...');

  const categories = Object.keys(CATEGORY_SEARCH_TERMS);
  let downloaded = 0;
  let skipped = 0;

  for (const category of categories) {
    console.log(`\nProcessing category: ${category}`);
    const terms = CATEGORY_SEARCH_TERMS[category];

    for (const term of terms) {
      if (downloaded >= 30) break; // Limit total images

      console.log(`  Searching: ${term}`);
      try {
        const results = await searchWikimediaCommons(term, 5);

        for (const img of results) {
          if (downloaded >= 30) break;

          // Generate filename
          const ext = path.extname(new URL(img.url).pathname) || '.jpg';
          const safeTitle = img.title.replace(/[^a-z0-9]/gi, '-').toLowerCase().substring(0, 50);
          const filename = `${category.toLowerCase().replace(/[^a-z0-9]/gi, '-')}-${safeTitle}${ext}`;
          const filepath = path.join(IMAGES_DIR, filename);

          // Check if already exists
          if (fs.existsSync(filepath)) {
            console.log(`    Skipping (exists): ${filename}`);
            skipped++;
            continue;
          }

          try {
            console.log(`    Downloading: ${filename}`);
            await downloadImage(img.url, filepath);

            // Add to image map
            imageMap[category] = imageMap[category] || [];
            imageMap[category].push({
              filename,
              url: `/media/articles/${filename}`,
              alt: img.description,
              caption: img.credit,
              sourceUrl: img.sourceUrl,
              category,
              searchTerm: term,
            });

            downloaded++;
            console.log(`    ✓ Saved: ${filename}`);

            // Be nice to the API
            await new Promise(r => setTimeout(r, 500));
          } catch (err) {
            console.error(`    ✗ Failed: ${err.message}`);
          }
        }
      } catch (err) {
        console.error(`  Search failed: ${err.message}`);
      }
    }
  }

  // Save image map
  fs.writeFileSync(IMAGE_MAP_FILE, JSON.stringify(imageMap, null, 2), 'utf-8');
  console.log(`\nDone! Downloaded: ${downloaded}, Skipped: ${skipped}`);
  console.log(`Image map saved to: ${IMAGE_MAP_FILE}`);
}

main().catch(console.error);