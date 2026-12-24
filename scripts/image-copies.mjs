// Makes smaller copies of every photo in public/images for phones and cards, into
// public/images/_w/<width>/. Originals are only read. Runs before `dev` and `build`;
// copies that are already up to date are skipped. See src/lib/image-loader.ts.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = "public/images";
const WIDTHS = [480, 828];

const photos = (await readdir(ROOT, { recursive: true })).filter(
  (f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith("_w"),
);

const jobs = photos.flatMap((file) => WIDTHS.map((width) => ({ file, width })));
let made = 0;

async function copy({ file, width }) {
  const from = path.join(ROOT, file);
  const to = path.join(ROOT, "_w", String(width), `${file}.webp`);
  const done = await stat(to).catch(() => null);
  if (done && done.mtimeMs >= (await stat(from)).mtimeMs) return;
  await mkdir(path.dirname(to), { recursive: true });
  await sharp(from).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(to);
  made++;
}

// A few at a time, so a build machine isn't swamped.
for (let i = 0; i < jobs.length; i += 8) await Promise.all(jobs.slice(i, i + 8).map(copy));

console.log(`Photo copies: ${made} made, ${jobs.length - made} already up to date.`);
