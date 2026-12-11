// Prepare a photo for the site, the same way every time.
//
//   node scripts/add-image.mjs <source-image> <name>          site photo
//   node scripts/add-image.mjs <source-image> <name> --team   team headshot
//
// <name>: lowercase words joined by hyphens, e.g. nike-after-dark-team-v3.
// Use a NEW name when replacing a photo (add -v2, -v3...) so browsers don't
// keep showing the old one from their cache.
//
// Site photo  -> public/images/site/<name>-sm.webp (800px wide)
//                public/images/site/<name>-lg.webp (up to 2000px wide)
//                and prints the `local` widths to put in src/data/images.ts.
// Team photo  -> public/images/team/<name>.webp, cropped to 800x1000 (4:5),
//                face kept near the top.
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const [src, name, flag] = process.argv.slice(2);
if (!src || !name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
  console.error('Usage: node scripts/add-image.mjs <source-image> <name-with-hyphens> [--team]');
  process.exit(1);
}
if (!existsSync(src)) { console.error(`Can't find ${src}`); process.exit(1); }

const meta = await sharp(src).metadata();
if (flag === '--team') {
  const out = `public/images/team/${name}.webp`;
  await sharp(src).rotate().resize(800, 1000, { fit: 'cover', position: 'north' }).webp({ quality: 82 }).toFile(out);
  console.log(`Saved ${out}\nIn src/data/pages.ts set the person's photo to: '/images/team/${name}.webp'`);
} else {
  if (meta.width < 1200) console.warn(`Note: this photo is only ${meta.width}px wide, so it may look soft on large screens. A bigger original is better if there is one.`);
  const lgW = Math.min(meta.width, 2000);
  const smW = Math.min(meta.width, 800);
  await sharp(src).rotate().resize({ width: lgW }).webp({ quality: 80 }).toFile(`public/images/site/${name}-lg.webp`);
  await sharp(src).rotate().resize({ width: smW }).webp({ quality: 78 }).toFile(`public/images/site/${name}-sm.webp`);
  console.log(`Saved public/images/site/${name}-sm.webp and -lg.webp
In src/data/images.ts, on the entry for this photo set:
    src: '/images/site/${name}',
    local: { sm: ${smW}, lg: ${lgW} },
and update its alt text to describe the new photo.`);
}
