/**
 *  Rollup configuration of the usage example of the README in the empty
 *  project of the task "test_package": the task-level option 'config'
 *  points here (#142).
 */
"use strict";

module.exports = {
  input:  "readme.js",
  output: { dir: "readme", format: "cjs" }
};
