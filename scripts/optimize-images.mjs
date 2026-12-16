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
  { src: 'Demo house.jpeg', out: 'villa-exterior', crop: { left: 28, top: 328, width: 484, height: 612 } },
  { src: 'Demo hosue.jpeg', out: 'villa-view-02', crop: { left: 36, top: 450, width: 648, height: 872 } },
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

// Open Graph / WhatsApp preview image (1200×630 JPEG – best supported by WhatsApp)
const title = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop offset="0" stop-color="#FFF8E9" stop-opacity="1"/>
      <stop offset="0.52" stop-color="#FFF8E9" stop-opacity="0.96"/>
      <stop offset="0.72" stop-color="#FFF8E9" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#D6AE72" stroke-width="3"/>
  <text x="80" y="190" font-family="Georgia, serif" font-size="30" fill="#9A7642" letter-spacing="6">SRI SAPTAKANIGAL THUNAI</text>
  <text x="80" y="300" font-family="Georgia, serif" font-size="78" fill="#51483D">Sangeetha</text>
  <text x="80" y="385" font-family="Georgia, serif" font-size="78" fill="#51483D">Nilayam</text>
  <text x="80" y="455" font-family="Georgia, serif" font-size="32" fill="#9A7642" font-style="italic">Housewarming · Griha Pravesam</text>
  <text x="80" y="510" font-family="Georgia, serif" font-size="30" fill="#51483D">19 &amp; 20 January 2027</text>
</svg>`;
const villa = await sharp(`${SRC}/Demo house.jpeg`).extract(jobs[0].crop).resize(560, 630, { fit: 'cover' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FFF8E9' } })
  .composite([{ input: villa, left: 640, top: 0 }, { input: Buffer.from(title), left: 0, top: 0 }])
  .jpeg({ quality: 82 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('✓ og-image');
