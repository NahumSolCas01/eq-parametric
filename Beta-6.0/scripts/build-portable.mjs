import { cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPackage } from '@electron/asar';
import { sourceFiles } from './sync-web-assets.mjs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(projectRoot, 'dist', 'portable-6.0');
// The Windows build of Electron: npm downloads it on Windows; elsewhere, pass its folder.
const electronDirectory = resolve(process.env.ELECTRON_WIN_DIST || resolve(projectRoot, 'node_modules/electron/dist'));
const stagingDirectory = await mkdtemp(join(tmpdir(), 'parametric-eq-beta6-'));
const appDirectory = join(stagingDirectory, 'app');

try {
  await rm(outputDirectory, { recursive: true, force: true });
  await mkdir(outputDirectory, { recursive: true });
  await cp(electronDirectory, outputDirectory, { recursive: true });
  await mkdir(join(appDirectory, 'www'), { recursive: true });
  await cp(resolve(projectRoot, 'package.json'), join(appDirectory, 'package.json'));
  for (const file of sourceFiles) {
    await cp(resolve(projectRoot, file), join(appDirectory, file));
  }
  await cp(resolve(projectRoot, 'electron'), join(appDirectory, 'electron'), { recursive: true });
  await cp(resolve(projectRoot, 'www/vendor'), join(appDirectory, 'www/vendor'), { recursive: true });
  await createPackage(appDirectory, join(outputDirectory, 'resources', 'app.asar'));
  await rename(join(outputDirectory, 'electron.exe'), join(outputDirectory, 'Parametric EQ.exe'));
  console.log(`Portable Windows app created at ${join(outputDirectory, 'Parametric EQ.exe')}`);
} finally {
  await rm(stagingDirectory, { recursive: true, force: true });
}