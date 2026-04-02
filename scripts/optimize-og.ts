import sharp from "sharp";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const src = resolve(root, "src/assets/og-image.png");
const dest = resolve(root, "public/og-image.png");

const { size: before } = (await import("fs")).statSync(src);

await sharp(src)
  .png({ compressionLevel: 9, effort: 10 })
  .toFile(dest);

const { size: after } = (await import("fs")).statSync(dest);
const pct = (((before - after) / before) * 100).toFixed(1);

console.log(`✓  public/og-image.png`);
console.log(`   ${(before / 1024).toFixed(0)}K → ${(after / 1024).toFixed(0)}K  (−${pct}%)`);
