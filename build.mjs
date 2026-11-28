import { build, context } from 'esbuild';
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
}
