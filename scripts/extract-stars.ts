/**
 * Extracts star positions from the night hero image.
 *
 * Algorithm:
 * 1. Convert to greyscale, get raw pixel data
 * 2. For each pixel, check if it's a local brightness peak
 *    (brighter than all neighbours in a radius)
 * 3. Reject anything inside the moon bounding box
 * 4. Reject anything where the surrounding region is too bright (cloud)
 * 5. Cluster nearby detections and take centroids
 * 6. Output as percentage coordinates + relative brightness
 */
import sharp from "sharp";

const INPUT = "src/assets/hero-night.png";
const OUTPUT = "src/assets/starmap.json";

// Moon region to exclude (percentages of image)
const MOON = { xMin: 10, xMax: 28, yMin: 8, yMax: 28 };

// Only keep stars in the upper portion of the image (sky above the cloud mass)
const MAX_Y_PCT = 55;

// Detection parameters
const PEAK_RADIUS = 3; // pixels — local max window
const BG_RADIUS = 12; // pixels — background sample radius
const MIN_BRIGHTNESS = 165; // pixel must be at least this bright
const MAX_BG_BRIGHTNESS = 100; // surrounding area must be darker than this (sky, not cloud)
const MIN_CONTRAST = 50; // pixel must be this much brighter than background
const CLUSTER_DIST = 8; // merge detections within this many pixels

interface Detection {
  x: number;
  y: number;
  brightness: number;
}

async function main() {
  const image = sharp(INPUT);
  const meta = await image.metadata();
  const width = meta.width!;
  const height = meta.height!;

  // Get greyscale pixel data
  const { data } = await image.greyscale().raw().toBuffer({ resolveWithObject: true });

  function px(x: number, y: number): number {
    if (x < 0 || x >= width || y < 0 || y >= height) return 0;
    return data[y * width + x];
  }

  // Step 1: Find local brightness peaks
  const detections: Detection[] = [];

  for (let y = PEAK_RADIUS; y < height - PEAK_RADIUS; y++) {
    for (let x = PEAK_RADIUS; x < width - PEAK_RADIUS; x++) {
      const val = px(x, y);
      if (val < MIN_BRIGHTNESS) continue;

      // Check if local maximum
      let isMax = true;
      for (let dy = -PEAK_RADIUS; dy <= PEAK_RADIUS && isMax; dy++) {
        for (let dx = -PEAK_RADIUS; dx <= PEAK_RADIUS && isMax; dx++) {
          if (dx === 0 && dy === 0) continue;
          if (px(x + dx, y + dy) > val) isMax = false;
        }
      }
      if (!isMax) continue;

      // Check moon exclusion zone
      const pctX = (x / width) * 100;
      const pctY = (y / height) * 100;
      if (pctX >= MOON.xMin && pctX <= MOON.xMax && pctY >= MOON.yMin && pctY <= MOON.yMax) continue;
      if (pctY > MAX_Y_PCT) continue;

      // Measure background brightness around this point
      let bgSum = 0;
      let bgCount = 0;
      for (let dy = -BG_RADIUS; dy <= BG_RADIUS; dy++) {
        for (let dx = -BG_RADIUS; dx <= BG_RADIUS; dx++) {
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < PEAK_RADIUS || dist > BG_RADIUS) continue;
          bgSum += px(x + dx, y + dy);
          bgCount++;
        }
      }
      const bgAvg = bgSum / bgCount;

      // Reject if background is too bright (cloud region)
      if (bgAvg > MAX_BG_BRIGHTNESS) continue;

      // Reject low contrast
      if (val - bgAvg < MIN_CONTRAST) continue;

      detections.push({ x, y, brightness: val });
    }
  }

  console.log(`Found ${detections.length} raw detections`);

  // Step 2: Cluster nearby detections
  const used = new Set<number>();
  const stars: { x: number; y: number; size: number }[] = [];

  for (let i = 0; i < detections.length; i++) {
    if (used.has(i)) continue;
    used.add(i);

    const cluster = [detections[i]];
    for (let j = i + 1; j < detections.length; j++) {
      if (used.has(j)) continue;
      const dx = detections[j].x - detections[i].x;
      const dy = detections[j].y - detections[i].y;
      if (Math.sqrt(dx * dx + dy * dy) <= CLUSTER_DIST) {
        cluster.push(detections[j]);
        used.add(j);
      }
    }

    // Centroid weighted by brightness
    let sumX = 0,
      sumY = 0,
      sumW = 0,
      maxB = 0;
    for (const d of cluster) {
      sumX += d.x * d.brightness;
      sumY += d.y * d.brightness;
      sumW += d.brightness;
      maxB = Math.max(maxB, d.brightness);
    }

    const cx = sumX / sumW;
    const cy = sumY / sumW;

    // Size based on cluster spread and brightness
    const spread = cluster.length;
    const size =
      spread >= 4 ? 2 : // big star
      spread >= 2 || maxB > 220 ? 1 : // medium
      0; // pinprick

    stars.push({
      x: Math.round((cx / width) * 10000) / 100, // percentage to 2 decimal places
      y: Math.round((cy / height) * 10000) / 100,
      size,
    });
  }

  // Sort by y then x for readability
  stars.sort((a, b) => a.y - b.y || a.x - b.x);

  console.log(`Clustered to ${stars.length} stars`);
  console.log(`Sizes: ${stars.filter((s) => s.size === 0).length} tiny, ${stars.filter((s) => s.size === 1).length} medium, ${stars.filter((s) => s.size === 2).length} bright`);

  // Write output
  const file = Bun.file(OUTPUT);
  await Bun.write(file, JSON.stringify(stars, null, 2));
  console.log(`Written to ${OUTPUT}`);
}

main().catch(console.error);
