#!/usr/bin/env node
/**
 * BlogLab Photo Deduplication Script
 * Identifies and helps resolve duplicate heroImage URLs across articles.
 *
 * Usage: node tools/deduplicate-photos.mjs [--fix]
 *   --fix: Apply fixes by removing duplicate references (keeps first occurrence)
 */

import fs from 'fs';
import path from 'path';

const ARTICLES_FILE = 'public/data/articles.json';
const BACKUP_DIR = 'backups';

function loadArticles() {
  return JSON.parse(fs.readFileSync(ARTICLES_FILE, 'utf8'));
}

function saveArticles(articles) {
  // Create backup
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(
    path.join(BACKUP_DIR, `articles-${timestamp}.json`),
    JSON.stringify(articles, null, 2)
  );

  // Save updated
  fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2));
}

function findDuplicates(articles) {
  const urlMap = new Map();

  articles.forEach((article, index) => {
    const url = article.heroImage?.url;
    if (!url) return;

    if (!urlMap.has(url)) {
      urlMap.set(url, []);
    }
    urlMap.get(url).push({ index, id: article.id, title: article.title });
  });

  const duplicates = [];
  urlMap.forEach((articles, url) => {
    if (articles.length > 1) {
      duplicates.push({ url, articles });
    }
  });

  return duplicates;
}

function printDuplicates(duplicates) {
  console.log(`\nFound ${duplicates.length} duplicate groups:\n`);

  duplicates.forEach((group, i) => {
    console.log(`${i + 1}. URL: ${group.url}`);
    group.articles.forEach((a, j) => {
      const marker = j === 0 ? '★ KEEP' : '  DUP ';
      console.log(`   ${marker} [${a.index}] ${a.id}: ${a.title}`);
    });
    console.log();
  });

  const totalDupes = duplicates.reduce((sum, g) => sum + g.articles.length - 1, 0);
  console.log(`Total duplicate entries: ${totalDupes}`);
  console.log(`Unique URLs after dedup: ${new Set(loadArticles().map(a => a.heroImage?.url).filter(Boolean)).size - totalDupes}`);
}

function fixDuplicates(articles, duplicates) {
  const toRemove = new Set();

  duplicates.forEach(group => {
    // Keep first occurrence, mark rest for removal
    for (let i = 1; i < group.articles.length; i++) {
      toRemove.add(group.articles[i].index);
    }
  });

  // Remove in reverse order to preserve indices
  const sortedIndices = Array.from(toRemove).sort((a, b) => b - a);

  sortedIndices.forEach(index => {
    const article = articles[index];
    console.log(`Removing heroImage from: ${article.id} (${article.title})`);
    article.heroImage = null;
  });

  return articles;
}

function main() {
  const shouldFix = process.argv.includes('--fix');

  const articles = loadArticles();
  const duplicates = findDuplicates(articles);

  printDuplicates(duplicates);

  if (shouldFix) {
    console.log('\n--- Applying fixes ---\n');
    const fixed = fixDuplicates(articles, duplicates);
    saveArticles(fixed);
    console.log('\n✓ Fixes applied. Backup saved to backups/');

    // Verify
    const verifyArticles = loadArticles();
    const verifyDuplicates = findDuplicates(verifyArticles);
    if (verifyDuplicates.length === 0) {
      console.log('✓ All duplicates resolved!');
    } else {
      console.log(`⚠ ${verifyDuplicates.length} duplicate groups remain`);
    }
  } else {
    console.log('\nRun with --fix to apply deduplication:');
    console.log('  node tools/deduplicate-photos.mjs --fix');
  }
}

main();