#!/usr/bin/env node
/**
 * Assign downloaded images to articles by category
 */

const fs = require('fs');
const path = require('path');

const ARTICLES_FILE = path.join(__dirname, '..', 'src', 'data', 'articles.json');
const IMAGE_MAP_FILE = path.join(__dirname, '..', 'public', 'media', 'articles', 'image-map.json');

function main() {
  const articles = JSON.parse(fs.readFileSync(ARTICLES_FILE, 'utf-8'));
  const imageMap = JSON.parse(fs.readFileSync(IMAGE_MAP_FILE, 'utf-8'));

  console.log(`Loaded ${articles.length} articles`);
  console.log('Available images by category:');
  for (const [cat, imgs] of Object.entries(imageMap)) {
    console.log(`  ${cat}: ${imgs.length} images`);
  }

  // Track used images per category to avoid duplicates
  const usedImages = {};
  for (const cat of Object.keys(imageMap)) {
    usedImages[cat] = new Set();
  }

  let assigned = 0;
  let skipped = 0;

  for (const article of articles) {
    // Skip if already has hero image
    if (article.heroImage && article.heroImage.url) {
      skipped++;
      continue;
    }

    // Map old categories to new ones for image assignment
    const categoryMap = {
      'Kolesarstvo': 'Šport',
      'Dediščina': 'Kultura',
      'Sezonsko': 'Weekend',
      'Gore & traili': 'Šport',
      'Gourmet': 'Zabava',
      'Vodniki': 'Weekend',
      'Politika': 'Aktualno',
      'Aktualno': 'Aktualno',
      'aktualno': 'Aktualno',
      'Novice': 'Aktualno',
    };

    const targetCategory = categoryMap[article.category] || article.category;
    const images = imageMap[targetCategory];

    if (!images || images.length === 0) {
      console.log(`No images for category: ${targetCategory} (original: ${article.category})`);
      skipped++;
      continue;
    }

    // Find an unused image
    let assignedImage = null;
    for (const img of images) {
      if (!usedImages[targetCategory].has(img.filename)) {
        assignedImage = img;
        usedImages[targetCategory].add(img.filename);
        break;
      }
    }

    // If all used, pick the first one
    if (!assignedImage) {
      assignedImage = images[0];
    }

    article.heroImage = {
      url: assignedImage.url,
      alt: assignedImage.alt || article.title,
      caption: assignedImage.caption,
      sourceUrl: assignedImage.sourceUrl,
    };

    assigned++;
    console.log(`Assigned "${assignedImage.filename}" to "${article.title.substring(0, 50)}..." (${article.category} -> ${targetCategory})`);
  }

  fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2), 'utf-8');

  console.log(`\nDone! Assigned: ${assigned}, Skipped (already had image): ${skipped}`);

  // Verify
  const withImages = articles.filter(a => a.heroImage?.url).length;
  console.log(`Articles with hero images: ${withImages}/${articles.length}`);
}

main();