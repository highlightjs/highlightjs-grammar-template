# [your grammar] - a language grammar for highlight.js

Starter repository for a third-party [highlight.js](https://highlightjs.org/) grammar.

Rename `example` everywhere: the file in `src/languages/`, the test folder,
`src/cjs-entry.js`, `rollup.config.mjs`, `test/markup.js`, and `package.json`.

## Usage

The ES modules are the canonical build. The CJS files are an optional extra for
Highlight.js v11. Install the package from npm, or copy the files you need from
`dist/` into your project. See the
[language contribution guide](https://highlightjs.readthedocs.io/en/latest/language-contribution.html).

| File | Format | Use |
|---|---|---|
| `dist/example.js`, `dist/example.min.js` | ES module | default export is the grammar; you register it |
| `dist/example.cjs`, `dist/example.min.cjs` | CommonJS | v11: registers itself on the global `hljs` |

### ES modules

With npm:

```javascript
import hljs from 'highlight.js';
import example from 'highlightjs-your-grammar';

hljs.registerLanguage('example', example);
```

In the browser, with files copied into your project:

```html
<script type="module">
  import hljs from '/assets/highlight.min.js';
  import example from '/assets/example.min.js';

  hljs.registerLanguage('example', example);
  hljs.highlightAll();
</script>
```

### Highlight.js v11 (CJS)

The CJS files register the grammar as soon as they load, and export nothing.
The global `hljs` must exist first.

With script tags, copy `dist/example.min.cjs` into your project. Your server must
send `.cjs` files as JavaScript; some do not by default.

```html
<script src="/assets/highlight.min.js"></script>
<script src="/assets/example.min.cjs"></script>
<script>hljs.highlightAll();</script>
```

With `require()`:

```javascript
globalThis.hljs = require('highlight.js');
require('highlightjs-your-grammar');
```

`hljs.registerLanguage('example', require('highlightjs-your-grammar'))` does not work, because
`require()` returns `{}`.

## Develop

```bash
npm install
npm test        # builds dist/, then runs the markup tests against every file
npm run build   # builds dist/ only
```

Commit `dist/` with your source.

### v11 support is optional

Your grammar does not have to support Highlight.js v11. The minimum is
`dist/example.js` and `dist/example.min.js`. To drop v11:

1. Delete `src/cjs-entry.js`, its entry in `rollup.config.mjs`, and the two `.cjs` files.
2. In `package.json`, remove the `require` export and point `main` at `dist/example.js`.
3. Remove the v11 section above from this README.

## License

MIT. See [LICENSE](LICENSE).
