import { minify } from 'terser';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const hljsVersion = require('highlight.js/package.json').version;
const banner = `/*! \`example\` grammar built and tested with Highlight.js ${hljsVersion} */\n`;

// Keep both CDN entry points in sync with the standalone build.
const cdn = (file, format, footer = '') => ({
  file,
  format,
  name: 'hljsExample',
  banner,
  footer,
  plugins: [{
    name: 'minify-cdn',
    async renderChunk(code) {
      const result = await minify(code, { module: format === 'es' });
      return { code: result.code, map: null };
    }
  }]
});

const register = 'hljs.registerLanguage("example", hljsExample);';

export default {
  input: 'src/languages/example.js',
  output: [
    {
      file: 'dist/example.es.js',
      format: 'es',
      banner
    },
    {
      file: 'dist/example.cjs',
      format: 'cjs',
      exports: 'default',
      banner
    },
    {
      file: 'dist/example.js',
      format: 'iife',
      name: 'hljsExample',
      banner,
      footer: register
    },
    cdn('dist/example.min.js', 'iife', register),
    cdn('dist/example.es.min.js', 'es')
  ]
};
