import { build, context } from 'esbuild';
import { copyFile, cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const watch = process.argv.includes('--watch');
const root = fileURLToPath(new URL('.', import.meta.url));
const options = {
  absWorkingDir: root,
  entryPoints: ['flipbook/entry.jsx'],
  outfile: 'assets/flipbook.bundle.js',
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  logLevel: 'info'
};

if (watch) {
  const builder = await context(options);
  await builder.watch();
  console.log('Watching the React flipbook for changes.');
  await import('./server.mjs');
} else {
  await build(options);
  await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
  await Promise.all([
    copyFile(new URL('./index.html', import.meta.url), new URL('./dist/index.html', import.meta.url)),
    copyFile(new URL('./styles.css', import.meta.url), new URL('./dist/styles.css', import.meta.url)),
    copyFile(new URL('./app.js', import.meta.url), new URL('./dist/app.js', import.meta.url)),
    ...['about.html', 'bookshelf.html', 'contact.html', 'pages.css', 'pages.js'].map(name => copyFile(new URL(`./${name}`, import.meta.url), new URL(`./dist/${name}`, import.meta.url))),
    cp(new URL('./assets/', import.meta.url), new URL('./dist/assets/', import.meta.url), { recursive: true, force: true })
  ]);
}
