// Re-grade the hero panel photos — CDE direction 18 Dec 2026:
// "slightly lower saturation and navy shadows", consistent across every photo.
// Reads the originals already in public/images and writes *-graded.jpg.
// Re-runnable; originals are never modified.
import sharp from "sharp";

const jobs = [
  ["public/images/london-golden-hour.jpg", "public/images/london-graded.jpg"],
  ["public/images/lagos-golden-hour.jpg", "public/images/lagos-graded.jpg"],
  [
    "public/images/lagos-skyline-sunset.jpg",
    "public/images/lagos-aerial-graded.jpg",
  ],
];

for (const [src, dest] of jobs) {
  await sharp(src)
    .modulate({ saturation: 0.78, brightness: 0.99 })
    // per-channel: R and G slightly pulled down, blue lifted in the shadows
    .linear([0.97, 0.98, 1.0], [0, 1, 5])
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(dest);
  console.log(`${dest} written`);
}
