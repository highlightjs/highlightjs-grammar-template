/*! `example` grammar for Highlight.js */

'use strict';

/*
Grammar: Example
Description: Replace this stub with your grammar.
Category: misc
*/

function grammar(hljs) {
  return {
    name: 'Example',
    aliases: [ 'example' ],
    keywords: {
      keyword: 'fn let',
      literal: 'true false'
    },
    contains: [
      hljs.HASH_COMMENT_MODE,
      {
        match: /"[^"]*"/,
        scope: 'string'
      }
    ]
  };
}

// Optional Highlight.js v11 support: register on the host's global `hljs`
// and export nothing.
hljs.registerLanguage('example', grammar);
