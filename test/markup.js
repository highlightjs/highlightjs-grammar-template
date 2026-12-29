import fs from 'fs';
import path from 'path';
import vm from 'node:vm';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import 'should';
import hljs from 'highlight.js/lib/core';
import example from '../dist/example.js';
import minified from '../dist/example.min.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const expects = globSync(path.join(here, 'markup/example/*.expect.txt'));

const builds = [['example.js', example], ['example.min.js', minified]];
// the CJS files are optional
for (const file of ['example.cjs', 'example.min.cjs']) {
  if (fs.existsSync(path.join(here, '../dist', file))) builds.push([file]);
}

for (const [build, grammar] of builds) {
  const instance = hljs.newInstance();
  if (grammar) {
    instance.registerLanguage('example', grammar);
  } else {
    const code = fs.readFileSync(path.join(here, '../dist', build), 'utf8');
    vm.runInNewContext(code, { hljs: instance });
  }

  describe(build, () => {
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
