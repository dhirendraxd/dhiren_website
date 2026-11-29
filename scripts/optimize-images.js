#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = path.resolve(process.cwd());
const assetsDir = path.join(ROOT, 'src', 'assets');
const outDir = path.join(ROOT, 'public', 'optimized_images');
const publicImageFiles = [
  'about me.jpg',
  'front viewabout me images.webp',
  'WhatsApp Image 2026-09-15 at 9.55.40 PM.jpeg',
];
const responsiveImageFiles = new Set([
  '2nd-new.webp',
  'civic-tech.webp',
  'untitled-design.webp',
]);
const responsiveWidths = [480, 768, 1024];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function isImage(file) {
  return /\.(jpe?g|png|webp|avif)$/i.test(file);
}

async function processFile(srcPath, relPath) {
  const sourceRoot = srcPath.startsWith(assetsDir) ? assetsDir : path.join(ROOT, 'public');
  const destDir = path.join(outDir, path.dirname(relPath));
  ensureDir(destDir);
  const srcFull = path.join(sourceRoot, relPath);
  const destWebp = path.join(destDir, path.basename(relPath).replace(/\.[^.]+$/, '.webp'));

  await sharp(srcFull)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(destWebp);
  console.log(`Optimized: ${relPath} -> ${path.relative(ROOT, destWebp)}`);

  if (sourceRoot === assetsDir && responsiveImageFiles.has(relPath)) {
    const { width: sourceWidth } = await sharp(srcFull).metadata();
    const variantWidths = responsiveWidths.filter((width) => width <= (sourceWidth ?? 0));

    await Promise.all(variantWidths.map(async (width) => {
      const variantPath = path.join(destDir, `${path.basename(relPath, path.extname(relPath))}-${width}.webp`);
      await sharp(srcFull)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80, effort: 6 })
        .toFile(variantPath);
      console.log(`Optimized: ${relPath} -> ${path.relative(ROOT, variantPath)}`);
    }));
  }
}

async function walk(dir, base = '') {
  const jobs = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      jobs.push(walk(p, path.join(base, name)));
    } else if (stat.isFile() && isImage(name)) {
      jobs.push(processFile(p, path.join(base, name)));
    }
  }
  await Promise.all(jobs);
}

ensureDir(outDir);

if (!fs.existsSync(assetsDir)) {
  console.error('No assets directory found at', assetsDir);
  process.exit(1);
}

console.log('Starting image optimization (outputs to public/optimized_images/)');
await walk(assetsDir);
for (const file of publicImageFiles) {
  const sourcePath = path.join(ROOT, 'public', file);
  if (fs.existsSync(sourcePath)) {
    await processFile(sourcePath, file);
  }
}
