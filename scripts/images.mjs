// Regenerates the web images from the originals in photos/. Output is committed,
// so this only needs running when a photo changes:  npm i --no-save sharp && npm run images
import sharp from 'sharp';
const IN = 'photos/', OUT = 'src/static/img/';

// Crops remove camera watermarks. `blur` hides a readable number plate.
const jobs = [
  { out: 'truck-warehouse', in: 'truck-mercedes-warehouse.jpg', crop: [0, 480, 1040, 860], blur: [700, 655, 125, 70], widths: [480, 760, 1040] },
  { out: 'truck-volvo-side', in: 'truck-volvo-side.jpg', crop: [0, 110, 1080, 570], widths: [480, 760, 1080] },
  { out: 'truck-red', in: 'truck-mercedes-red.jpg', crop: [0, 110, 487, 609], widths: [360, 487] },
  { out: 'truck-white-green', in: 'truck-mercedes-white-green.jpg', crop: [0, 100, 780, 975], widths: [360, 720] },
  { out: 'truck-white', in: 'truck-mercedes-warehouse.jpg', crop: [120, 520, 832, 1040], blur: [700, 655, 125, 70], widths: [360, 720] },
];
for (const j of jobs) {
  let src = await sharp(IN + j.in).toBuffer();
  if (j.blur) {
    const [left, top, width, height] = j.blur;
    const patch = await sharp(src).extract({ left, top, width, height }).blur(14).toBuffer();
    src = await sharp(src).composite([{ input: patch, left, top }]).jpeg({ quality: 95 }).toBuffer();
  }
  const [left, top, width, height] = j.crop;
  for (const w of j.widths)
    await sharp(src).extract({ left, top, width, height }).resize(w).webp({ quality: 74 }).toFile(`${OUT}${j.out}-${w}.webp`);
}

// Logo: trim the surrounding white. The D mark on its own becomes the favicon.
const logo = await sharp(IN + 'logo-original.png').trim({ threshold: 20 }).linear(1.01, 0).toBuffer();
await sharp(logo).resize({ width: 480 }).webp({ quality: 90 }).toFile(OUT + 'logo.webp');
await sharp(logo).resize({ width: 600 }).png({ palette: true }).toFile(OUT + 'logo.png');
const mark = await sharp(logo).extract({ left: 0, top: 0, width: 325, height: 328 }).toBuffer();
for (const s of [48, 180])
  await sharp(mark).resize(s, s, { fit: 'contain', background: '#fff' }).png().toFile(`${OUT}icon-${s}.png`);
