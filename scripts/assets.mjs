import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(root, 'assets', 'app-icon.png');
const publicDir = path.join(root, 'public');
const brandDir = path.join(publicDir, 'brand');

await mkdir(brandDir, { recursive: true });

const sizes = [
  [512, path.join(brandDir, 'app-icon-512.png')],
  [192, path.join(brandDir, 'app-icon-192.png')],
  [180, path.join(publicDir, 'apple-touch-icon.png')],
  [32, path.join(publicDir, 'favicon-32.png')],
  [16, path.join(publicDir, 'favicon-16.png')],
];

for (const [size, target] of sizes) {
  await sharp(source).resize(size, size, { fit: 'cover' }).png({ compressionLevel: 9 }).toFile(target);
}

await sharp(source)
  .resize(64, 64, { fit: 'cover' })
  .webp({ quality: 90 })
  .toFile(path.join(brandDir, 'app-icon-64.webp'));

const icon = await sharp(source).resize(120, 120, { fit: 'cover' }).png().toBuffer();

const text = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="80" y="76" width="64" height="4" rx="2" fill="#5d48db"/>
  <text x="80" y="300" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="32" font-weight="500" fill="#2e2e2e">Unibank</text>
  <text x="80" y="392" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="64" font-weight="400" letter-spacing="-1.1" fill="#5d48db">Все банки. Один экран.</text>
  <text x="80" y="456" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="400" fill="#5f5f5f">Счета, карты и операции из разных банков. Данные остаются на устройстве.</text>
  <text x="80" y="556" font-family="Manrope, Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="400" fill="#6e6e6e">unibank.dev</text>
</svg>`;

await sharp(Buffer.from(text))
  .composite([{ input: icon, left: 80, top: 112 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og.png'));

const promptSource = path.join(root, 'src', 'audit-prompt.md');
await copyFile(promptSource, path.join(publicDir, 'apk-audit-prompt.md'));

console.log('assets: app icons, og.png and audit prompt written');
