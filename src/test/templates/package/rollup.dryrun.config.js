/**
 *  Rollup configuration of the target "dryrun" in the empty project of the
 *  task "test_package": a dry run must not write its output directory.
 */
"use strict";

module.exports = {
  input:  "index.js",
  output: { dir: "dryrun", format: "cjs" }
};
