#!/usr/bin/env node
/**
 * BlogLab WebP Image Converter
 * Converts JPEG/PNG images to WebP format for better performance.
 *
 * Usage: node tools/convert-webp.mjs [options]
 * Options:
 *   --input, -i     Input directory (default: public/media)
 *   --output, -o    Output directory (default: same as input)
 *   --quality, -q   WebP quality 1-100 (default: 85)
 *   --recursive, -r Process subdirectories recursively (default: true)
 *   --dry-run       Show what would be converted without writing
 *   --force         Overwrite existing WebP files
 *   --help, -h      Show this help
 */

import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    input: 'public/media',
    output: null,
    quality: 85,
    recursive: true,
    dryRun: false,
    force: false,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--input':
      case '-i':
        options.input = args[++i];
        break;
      case '--output':
      case '-o':
        options.output = args[++i];
        break;
      case '--quality':
      case '-q':
        options.quality = parseInt(args[++i], 10);
        break;
      case '--recursive':
      case '-r':
        options.recursive = true;
        break;
      case '--no-recursive':
        options.recursive = false;
        break;
      case '--dry-run':
        options.dryRun = true;
        break;
      case '--force':
        options.force = true;
        break;
      case '--help':
      case '-h':
        options.help = true;
        break;
    }
  }

  return options;
}

function findImages(dir, recursive = true) {
  const images = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && recursive) {
      images.push(...findImages(fullPath, recursive));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        images.push(fullPath);
      }
    }
  }

  return images;
}

function getOutputPath(inputPath, inputDir, outputDir, quality) {
  const relativePath = path.relative(inputDir, inputPath);
  const parsed = path.parse(relativePath);
  const outputName = `${parsed.name}-q${quality}.webp`;
  return path.join(outputDir || inputDir, parsed.dir, outputName);
}

function checkCwebp() {
  return new Promise((resolve) => {
    const proc = spawn('cwebp', ['-version'], { stdio: 'ignore' });
    proc.on('close', (code) => resolve(code === 0));
    proc.on('error', () => resolve(false));
  });
}

async function convertToWebp(inputPath, outputPath, quality) {
  return new Promise((resolve, reject) => {
    const args = [
      '-q', quality.toString(),
      '-m', '6',  // Compression method (0-6, 6 is best)
      '-mt',      // Multi-threading
      inputPath,
      '-o', outputPath
    ];

    const proc = spawn('cwebp', args);
    let stderr = '';

    proc.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    proc.on('close', (code) => {
      if (code === 0) {
        resolve({ success: true, outputPath });
      } else {
        reject(new Error(`cwebp exited with code ${code}: ${stderr}`));
      }
    });

    proc.on('error', (err) => {
      reject(new Error(`Failed to spawn cwebp: ${err.message}`));
    });
  });
}

function getFileSize(path) {
  try {
    return fs.statSync(path).size;
  } catch {
    return 0;
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
  const options = parseArgs();

  if (options.help) {
    console.log(`
BlogLab WebP Image Converter

Usage: node tools/convert-webp.mjs [options]

Options:
  --input, -i     Input directory (default: public/media)
  --output, -o    Output directory (default: same as input)
  --quality, -q   WebP quality 1-100 (default: 85)
  --recursive, -r Process subdirectories recursively (default: true)
  --no-recursive  Disable recursive processing
  --dry-run       Show what would be converted without writing
  --force         Overwrite existing WebP files
  --help, -h      Show this help

Examples:
  node tools/convert-webp.mjs
  node tools/convert-webp.mjs -i public/media/articles -q 90
  node tools/convert-webp.mjs --dry-run --force
    `);
    process.exit(0);
  }

  const inputDir = path.resolve(PROJECT_ROOT, options.input);
  const outputDir = options.output ? path.resolve(PROJECT_ROOT, options.output) : inputDir;

  if (!fs.existsSync(inputDir)) {
    console.error(`Error: Input directory does not exist: ${inputDir}`);
    process.exit(1);
  }

  console.log('🔍 Checking for cwebp...');
  const hasCwebp = await checkCwebp();
  if (!hasCwebp) {
    console.error('❌ Error: cwebp not found. Please install libwebp-tools:');
    console.error('   Ubuntu/Debian: sudo apt-get install webp');
    console.error('   macOS: brew install webp');
    console.error('   Windows: choco install webp');
    process.exit(1);
  }
  console.log('✅ cwebp found');

  console.log(`📁 Scanning for images in: ${inputDir}`);
  const images = findImages(inputDir, options.recursive);
  console.log(`📸 Found ${images.length} image(s) to process`);

  if (images.length === 0) {
    console.log('No images found. Exiting.');
    return;
  }

  const results = {
    converted: 0,
    skipped: 0,
    failed: 0,
    totalSavings: 0
  };

  for (const imagePath of images) {
    const outputPath = getOutputPath(imagePath, inputDir, outputDir, options.quality);
    const outputDirPath = path.dirname(outputPath);

    // Create output directory if needed
    if (!fs.existsSync(outputDirPath)) {
      fs.mkdirSync(outputDirPath, { recursive: true });
    }

    // Check if WebP already exists
    if (fs.existsSync(outputPath) && !options.force) {
      console.log(`⏭️  Skipping (exists): ${path.relative(inputDir, imagePath)}`);
      results.skipped++;
      continue;
    }

    const inputSize = getFileSize(imagePath);

    if (options.dryRun) {
      console.log(`🔄 Would convert: ${path.relative(inputDir, imagePath)} -> ${path.relative(outputDir || inputDir, outputPath)}`);
      results.converted++;
      continue;
    }

    try {
      console.log(`🔄 Converting: ${path.relative(inputDir, imagePath)}...`);
      const startTime = Date.now();
      await convertToWebp(imagePath, outputPath, options.quality);
      const duration = Date.now() - startTime;

      const outputSize = getFileSize(outputPath);
      const savings = inputSize - outputSize;
      const savingsPercent = ((savings / inputSize) * 100).toFixed(1);
      results.totalSavings += savings;
      results.converted++;

      console.log(`   ✅ ${formatBytes(inputSize)} → ${formatBytes(outputSize)} (${savingsPercent}% smaller, ${duration}ms)`);
    } catch (error) {
      results.failed++;
      console.error(`   ❌ Failed: ${error.message}`);
    }
  }

  console.log('\n📊 Conversion Summary:');
  console.log(`   Converted: ${results.converted}`);
  console.log(`   Skipped:   ${results.skipped}`);
  console.log(`   Failed:    ${results.failed}`);
  console.log(`   Total savings: ${formatBytes(results.totalSavings)}`);

  if (results.failed > 0) {
    process.exit(1);
  }
}

main().catch(console.error);