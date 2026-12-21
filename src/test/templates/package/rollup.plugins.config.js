/**
 *  Rollup configuration of the target "plugins" in the empty project of the
 *  task "test_package": two outputs and a plugin whose closeBundle hook
 *  writes 'plugins/closed.txt' with the formats written before (#95).
 */
"use strict";

const fs   = require( "node:fs"   );
const path = require( "node:path" );

const written = [ ];

const recorder = {
  name: "recorder",
  writeBundle( options ) { written.push( options.format ); },
  closeBundle() {
    fs.writeFileSync( path.join( "plugins", "closed.txt" ), written.sort().join( "," ));
  }
};

module.exports = {
  input:   "index.js",
  plugins: [ recorder ],
  output:  [
    { dir: "plugins/cjs", format: "cjs" },
    { dir: "plugins/es",  format: "es"  }
  ]
};
