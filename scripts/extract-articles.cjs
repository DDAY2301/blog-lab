#!/usr/bin/env node
/**
 * Extract articles from src/App.jsx and save as validated JSON
 * Run: node scripts/extract-articles.js
 */

const fs = require('fs');
const path = require('path');
const { z } = require('zod');

const APP_PATH = path.join(__dirname, '..', 'src', 'App.jsx');
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'articles.json');

const ArticleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  seoDescription: z.string().optional(),
  content: z.string().min(1),
  category: z.string().min(1),
  author: z.string().min(1),
  status: z.enum(['published', 'draft']),
  heroImage: z.object({
    url: z.string(),
    alt: z.string(),
    caption: z.string(),
    sourceUrl: z.string().optional(),
  }).nullable().optional(),
  video: z.object({
    url: z.string(),
    title: z.string(),
  }).nullable().optional(),
  gallery: z.array(z.object({
    url: z.string(),
    alt: z.string(),
    caption: z.string(),
  })).optional().default([]),
  sources: z.array(z.union([
    z.object({
      label: z.string(),
      url: z.string(),
    }),
    z.string()
  ])).optional().default([]),
  createdAt: z.string().datetime({ offset: true }),
  updatedAt: z.string().datetime({ offset: true }),
});

const ArticlesArraySchema = z.array(ArticleSchema);

function extractArticles() {
  const content = fs.readFileSync(APP_PATH, 'utf-8');

  // Find the starterArticles array
  const startMarker = 'const starterArticles = [';
  const startIndex = content.indexOf(startMarker);
  if (startIndex === -1) {
    throw new Error('starterArticles not found in App.jsx');
  }

  // Find the matching closing bracket
  let bracketCount = 0;
  let endIndex = -1;
  let inString = false;
  let stringChar = '';
  let escaped = false;

  for (let i = startIndex; i < content.length; i++) {
    const char = content[i];

    if (!inString) {
      if (char === '"' || char === "'" || char === '`') {
        inString = true;
        stringChar = char;
      } else if (char === '[' || char === '{') {
        bracketCount++;
      } else if (char === ']' || char === '}') {
        bracketCount--;
        if (bracketCount === 0) {
          endIndex = i + 1;
          break;
        }
      }
    } else {
      if (escaped) {
        escaped = false;
      } else if (char === '\\') {
        escaped = true;
      } else if (char === stringChar) {
        inString = false;
      }
    }
  }

  if (endIndex === -1) {
    throw new Error('Could not find end of starterArticles array');
  }

  const articlesJson = content.slice(startIndex + startMarker.length - 1, endIndex);

  // Parse the JS object notation (handles trailing commas, unquoted keys, etc.)
  // We'll use a more lenient approach by evaluating it
  const articles = eval('(' + articlesJson + ')');

  console.log(`Extracted ${articles.length} articles`);
  return articles;
}

function validateArticles(articles) {
  const result = ArticlesArraySchema.safeParse(articles);

  if (!result.success) {
    console.error('Validation failed:');
    result.error.issues.forEach(issue => {
      console.error(`  ${issue.path.join('.')}: ${issue.message}`);
    });
    return null;
  }

  console.log('All articles validated successfully');
  return result.data;
}

function checkDuplicates(articles) {
  const imageUrls = new Map();
  const titles = new Map();

  articles.forEach((article, index) => {
    // Check hero image
    if (article.heroImage?.url) {
      const existing = imageUrls.get(article.heroImage.url);
      if (existing !== undefined) {
        console.warn(`DUPLICATE IMAGE: Article ${index} (${article.id}) shares hero image with article ${existing}`);
      }
      imageUrls.set(article.heroImage.url, index);
    }

    // Check gallery images
    article.gallery?.forEach(img => {
      if (img.url) {
        const existing = imageUrls.get(img.url);
        if (existing !== undefined) {
          console.warn(`DUPLICATE GALLERY IMAGE: Article ${index} (${article.id}) shares gallery image with article ${existing}`);
        }
        imageUrls.set(img.url, index);
      }
    });

    // Check title similarity
    const titleKey = article.title.toLowerCase().trim();
    if (titles.has(titleKey)) {
      console.warn(`DUPLICATE TITLE: Article ${index} (${article.id}) has same title as article ${titles.get(titleKey)}`);
    }
    titles.set(titleKey, index);
  });
}

function main() {
  try {
    const articles = extractArticles();
    const validated = validateArticles(articles);

    if (!validated) {
      process.exit(1);
    }

    checkDuplicates(validated);

    // Ensure output directory exists
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Write with pretty formatting
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(validated, null, 2), 'utf-8');
    console.log(`Written ${validated.length} articles to ${OUTPUT_FILE}`);

    // Print category distribution
    const categories = {};
    validated.forEach(a => {
      categories[a.category] = (categories[a.category] || 0) + 1;
    });
    console.log('\nCategory distribution:');
    Object.entries(categories).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
      console.log(`  ${cat}: ${count}`);
    });

    // Print image coverage
    const withHero = validated.filter(a => a.heroImage).length;
    console.log(`\nHero image coverage: ${withHero}/${validated.length} (${Math.round(withHero/validated.length*100)}%)`);

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();