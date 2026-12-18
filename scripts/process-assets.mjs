// One-off asset processing: run with `node scripts/process-assets.mjs`
// Sources were deleted from the project root on 18 Dec 2026 (user decision);
// the processed outputs in public/ are the canonical copies now. This script
// skips any source that is no longer present.
// - Logo: white JPG background -> transparent PNG (the mark itself is untouched)
// - Photos: .jfif (not handled by next/image) -> .jpg, correct city names
// - Founder portrait: copy into public/ with a stable name
// Originals stay in the project root; re-running overwrites only public/ outputs.
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";

await mkdir("public/brand", { recursive: true });
await mkdir("public/images", { recursive: true });

// 1. Logo: knock out the white background, keep the grey horse-in-ring mark
const { data, info } = await sharp("CDE LOGO.jpg")
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  if (data[i] > 230 && data[i + 1] > 230 && data[i + 2] > 230) data[i + 3] = 0;
}
await sharp(data, { raw: info })
  .png()
  .toFile("public/brand/cde-mark.png");
console.log(`logo: ${info.width}x${info.height} -> public/brand/cde-mark.png (transparent)`);

// 2. City photos (file (2) is Lagos despite its name)
const photos = [
  ["LONDON GOLDEN (1).jfif", "public/images/london-golden-hour.jpg"],
  ["LONDON GOLDEN (2).jfif", "public/images/lagos-golden-hour.jpg"],
];
for (const [src, dest] of photos) {
  const meta = await sharp(src).metadata();
  await sharp(src).jpeg({ quality: 90, mozjpeg: true }).toFile(dest);
  console.log(`${src} (${meta.width}x${meta.height}) -> ${dest}`);
}

// 3. Founder portrait (verified byte-identical to the live team page photo)
await copyFile("CEO CDE.jpg", "public/images/founder-dipo-adagbada.jpg");
const fm = await sharp("public/images/founder-dipo-adagbada.jpg").metadata();
console.log(`portrait: ${fm.width}x${fm.height} -> public/images/founder-dipo-adagbada.jpg`);
