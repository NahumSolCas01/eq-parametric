import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const webRoot = resolve(projectRoot, 'www');
const vendorRoot = resolve(webRoot, 'vendor');

export const sourceFiles = [
  'index.html',
  'style.css',
  'themes.css',
  'library.css',
  'metadata.js',
  'app.js',
  'library.js',
  'youtube.js',
  'downloads.js',
  'yt-page.js',
];
const vendorFiles = [
  ['node_modules/jszip/dist/jszip.min.js', 'jszip.min.js'],
  ['node_modules/@ffmpeg/ffmpeg/dist/umd/ffmpeg.js', 'ffmpeg.js'],
  ['node_modules/@ffmpeg/ffmpeg/dist/umd/814.ffmpeg.js', '814.ffmpeg.js'],
  ['node_modules/@ffmpeg/core/dist/umd/ffmpeg-core.js', 'ffmpeg-core.js'],
  ['node_modules/@ffmpeg/core/dist/umd/ffmpeg-core.wasm', 'ffmpeg-core.wasm'],
];

await mkdir(vendorRoot, { recursive: true });
for (const [source, target] of vendorFiles) {
  const targetPath = resolve(vendorRoot, target);
  await mkdir(dirname(targetPath), { recursive: true });
  await copyFile(resolve(projectRoot, source), targetPath);
}

for (const file of sourceFiles) {
  const content = await readFile(resolve(projectRoot, file), 'utf8');
  const webContent = file === 'index.html'
    ? content.replaceAll('./www/vendor/', './vendor/')
    : content;
  await writeFile(resolve(webRoot, file), webContent);
}