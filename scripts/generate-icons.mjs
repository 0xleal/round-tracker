import sharp from 'sharp';
import { mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const iconsDir = join(__dirname, '../public/icons');

if (!existsSync(iconsDir)) {
  mkdirSync(iconsDir, { recursive: true });
}

const sizes = [192, 512];

const createIcon = (size) => {
  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="#0c0c0c"/>
      <circle
        cx="${size/2}"
        cy="${size/2}"
        r="${size * 0.365}"
        stroke="#262626"
        stroke-width="${size * 0.042}"
        fill="none"
      />
      <circle
        cx="${size/2}"
        cy="${size/2}"
        r="${size * 0.365}"
        stroke="#22d3ee"
        stroke-width="${size * 0.042}"
        fill="none"
        stroke-dasharray="${size * 2.29}"
        stroke-dashoffset="${size * 0.57}"
        stroke-linecap="round"
        transform="rotate(-90 ${size/2} ${size/2})"
      />
      <text
        x="${size/2}"
        y="${size * 0.56}"
        text-anchor="middle"
        fill="#22d3ee"
        font-family="system-ui, -apple-system, sans-serif"
        font-size="${size * 0.25}"
        font-weight="700"
      >RT</text>
    </svg>
  `;
  return svg;
};

async function generateIcons() {
  for (const size of sizes) {
    const svg = createIcon(size);
    const outputPath = join(iconsDir, `icon-${size}.png`);

    await sharp(Buffer.from(svg))
      .png()
      .toFile(outputPath);

    console.log(`Generated: icon-${size}.png`);
  }

  // Also create apple-touch-icon
  const appleSvg = createIcon(180);
  await sharp(Buffer.from(appleSvg))
    .png()
    .toFile(join(iconsDir, 'apple-touch-icon.png'));
  console.log('Generated: apple-touch-icon.png');
}

generateIcons().catch(console.error);
