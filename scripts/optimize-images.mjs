// Converts the original photos in /source-photos into optimised WebP files
// (a large and a small version of each) inside /public/assets/images.
// Run again after replacing any source photo:  npm run assets:images
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'source-photos';
const OUT = 'public/assets/images';
mkdirSync(OUT, { recursive: true });

/** crop: area to keep (removes phone UI / camera watermarks). */
const jobs = [
  { src: 'family-portrait-hd.png', out: 'family-photo' },
  { src: 'parents.png', out: 'parents-photo' },
  { src: 'nameboard.png', out: 'nameboard', crop: { left: 30, top: 125, width: 1540, height: 490 } },
  { src: 'WhatsApp Image 2026-12-15 at 11.07.24 AM.jpeg', out: 'family-gallery-01', crop: { left: 0, top: 300, width: 960, height: 880 } },
  { src: 'WhatsApp Image 2026-12-15 at 11.07.25 AM(2).jpeg', out: 'family-gallery-02', crop: { left: 0, top: 280, width: 725, height: 1080 } },
  { src: 'WhatsApp Image 2026-12-15 at 11.07.25 AM(1).jpeg', out: 'family-gallery-03', crop: { left: 0, top: 300, width: 1200, height: 1160 } },
  { src: 'WhatsApp Image 2026-12-15 at 11.38.34 AM.jpeg', out: 'family-gallery-04', crop: { left: 0, top: 0, width: 1280, height: 860 } },
  { src: 'WhatsApp Image 2026-12-15 at 11.38.31 AM.jpeg', out: 'family-gallery-05' },
  { src: 'God.jpeg', out: 'divine-shrine' },
];

for (const job of jobs) {
  const base = () => {
    let img = sharp(`${SRC}/${job.src}`).rotate();
    if (job.crop) img = img.extract(job.crop);
    return img;
  };
  await base().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${OUT}/${job.out}.webp`);
  await base().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${OUT}/${job.out}-sm.webp`);
  console.log('✓', job.out);
}

// Free-licence decor photos (Unsplash License) used as atmospheric
// backgrounds. They are never presented as the family's own home.
// Credits are listed in README.md and src/config/invitation.ts.
const STOCK = 'stock-photos';
const stock = [
  { src: 'garlands.jpg', out: 'decor-garlands' },
  { src: 'lamp-rows.jpg', out: 'decor-lamp-rows' },
  { src: 'lamps-dark.jpg', out: 'decor-lamps-night' },
  { src: 'fire-basket.jpg', out: 'decor-homam' },
  { src: 'brass-kalash.jpg', out: 'decor-kalasam', crop: { left: 560, top: 170, width: 980, height: 940 } },
  { src: 'leaf-meal2.jpg', out: 'decor-feast', crop: { left: 480, top: 470, width: 1320, height: 720 } },
  { src: 'diyas-platter.jpg', out: 'decor-diyas', crop: { left: 0, top: 360, width: 1800, height: 840 } },
];
for (const job of stock) {
  const base = () => {
    let i = sharp(`${STOCK}/${job.src}`);
    if (job.crop) i = i.extract(job.crop);
    return i;
  };
  await base().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 68 }).toFile(`${OUT}/${job.out}.webp`);
  await base().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 64 }).toFile(`${OUT}/${job.out}-sm.webp`);
  console.log('✓', job.out);
}

// Open Graph / WhatsApp preview image: the family's own design, 1200×630 JPEG
await sharp('source-photos/og-image.png').resize(1200, 630, { fit: 'cover' }).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/og-image.jpg`);
console.log('✓ og-image');

// The new home (the only building picture on the site)
for (const [w, q, suffix] of [[1600, 82, ''], [760, 78, '-sm']]) {
  await sharp('source-photos/house-front.png').resize(w).webp({ quality: q }).toFile(`${OUT}/house-front${suffix}.webp`);
}
console.log('✓ house-front');
