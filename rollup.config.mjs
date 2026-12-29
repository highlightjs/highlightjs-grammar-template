import terser from '@rollup/plugin-terser';

const banner = '/*! `example` grammar for Highlight.js */\n';

// `rollup -c` writes the readable files, `--environment MINIFY:1` the .min ones.
const MINIFY = !!process.env.MINIFY;
const ext = MINIFY ? '.min' : '';

const build = (input, file, format) => ({
  input,
  output: { file, format, banner },
  plugins: MINIFY ? [terser()] : []
});

export default [
  // ES module: the canonical build.
  build('src/languages/example.js', `dist/example${ext}.js`, 'es'),
  // Optional Highlight.js v11 support: registers on the global `hljs`.
  // Delete this entry and src/cjs-entry.js if you only support ES modules.
  build('src/cjs-entry.js', `dist/example${ext}.cjs`, 'cjs')
];
