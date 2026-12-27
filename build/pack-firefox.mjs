import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createZipTask } from './zip.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.resolve(projectRoot, 'dist-mv2');
const manifestPath = path.resolve(distDir, 'manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error(
    `[Rabby Firefox] Missing ${manifestPath}. Run "yarn build:pro:mv2" first.`
  );
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const version = manifest.version || '0.0.0';
const xpiName = `Rabby-Firefox-v${version}.xpi`;
const xpiPath = path.resolve(projectRoot, xpiName);

await createZipTask(distDir, xpiPath);

const sizeMb = (fs.statSync(xpiPath).size / (1024 * 1024)).toFixed(2);
console.log(`[Rabby Firefox] Packed ${xpiName} (${sizeMb} MB)`);
