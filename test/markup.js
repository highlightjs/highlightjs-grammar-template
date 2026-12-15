import fs from 'fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import 'should';
import hljs from 'highlight.js/lib/core';
import example from '../dist/example.es.js';
import minified from '../dist/example.es.min.js';

const require = createRequire(import.meta.url);
const builds = [
  ['ESM', example],
  ['CommonJS', require('../dist/example.cjs')],
  ['minified ESM', minified],
  ['example.js'],
  ['example.min.js']
];

const here = path.dirname(fileURLToPath(import.meta.url));
const expects = globSync(path.join(here, 'markup/example/*.expect.txt'));

for (const [name, grammar] of builds) {
  const instance = hljs.newInstance();
  if (grammar) {
    instance.registerLanguage('example', grammar);
  } else {
    const code = fs.readFileSync(path.join(here, '../dist', name), 'utf8');
    vm.runInNewContext(code, { hljs: instance });
  }

  describe(name, () => {
    expects.forEach((filename) => {
      const name = path.basename(filename, '.expect.txt');
      const skipped = name.endsWith('.skip');
      const run = skipped ? it.skip : it;
      run(`should markup ${name}`, () => {
        const source = fs.readFileSync(filename.replace(/\.expect/, ''), 'utf8');
        const expected = fs.readFileSync(filename, 'utf8');
        instance.highlight(source, { language: 'example' }).value.trim()
          .should.equal(expected.trim());
      });
    });
  });
}
