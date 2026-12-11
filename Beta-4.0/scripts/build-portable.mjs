import { copyFile, cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPackage } from '@electron/asar';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(projectRoot, 'dist', 'portable-4.0');
const stagingDirectory = await mkdtemp(join(tmpdir(), 'parametric-eq-beta4-'));
const appDirectory = join(stagingDirectory, 'app');

try {
  await rm(outputDirectory, { recursive: true, force: true });
  await mkdir(outputDirectory, { recursive: true });
  await cp(resolve(projectRoot, 'node_modules/electron/dist'), outputDirectory, { recursive: true });
  await mkdir(join(appDirectory, 'electron'), { recursive: true });
  await mkdir(join(appDirectory, 'www'), { recursive: true });
  await cp(resolve(projectRoot, 'package.json'), join(appDirectory, 'package.json'));
  await cp(resolve(projectRoot, 'index.html'), join(appDirectory, 'index.html'));
  await cp(resolve(projectRoot, 'app.js'), join(appDirectory, 'app.js'));
  await cp(resolve(projectRoot, 'style.css'), join(appDirectory, 'style.css'));
  await cp(resolve(projectRoot, 'themes.css'), join(appDirectory, 'themes.css'));
  await cp(resolve(projectRoot, 'electron/main.cjs'), join(appDirectory, 'electron/main.cjs'));
  await cp(resolve(projectRoot, 'www/vendor'), join(appDirectory, 'www/vendor'), { recursive: true });
  await createPackage(appDirectory, join(outputDirectory, 'resources', 'app.asar'));
  await copyFile(join(outputDirectory, 'electron.exe'), join(outputDirectory, 'Parametric EQ.exe'));
  console.log(`Portable Windows app created at ${join(outputDirectory, 'Parametric EQ.exe')}`);
} finally {
  await rm(stagingDirectory, { recursive: true, force: true });
}