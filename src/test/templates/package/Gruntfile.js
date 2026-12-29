/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed plugin into (see src/test/package/90.01.package.spec.js).
 *
 *  The task-level options and the targets 'always' (both in call_rollup.js),
 *  'treeshake', 'dotted', 'dryrunfalse', 'envdryrun' and 'json' are the
 *  examples of the README (#142). The test 00.03.readme.spec.js compares its
 *  code blocks with their copies here and in call_rollup.js (#201).
 */
"use strict";

const usage = require( "./call_rollup.js" );

// the README calls the target of this example 'always', like the one of the
// usage example; here it runs as target 'dryrunfalse'
const example = {
  always: { options: { dryrun: false }}   // runs Rollup, also with DRYRUN=true
};

module.exports = function( grunt ) {
  grunt.initConfig({
    call_rollup: {
      ...usage( grunt, { }),   // the task-level options and the target 'always'
      treeshake:   { options: { override: { treeshake: false }}},
      dotted:      { options: { override: { "output.format": "es" }}},
      dryrunfalse: example.always,
      envdryrun:   { options: { dryrun: process.env.ROLLUP_DRYRUN === "true" }},
      json:        { options: { config: "rollup.config.json" }},
      valid:       { options: { config: "rollup.config.js" }},
      dryrun:      { options: { config: "rollup.dryrun.config.js", dryrun: true }},
      plugins:     { options: { config: "rollup.plugins.config.js" }},
      invalid:     { options: { config: null }}
    }
  });
  grunt.loadNpmTasks( "grunt-call-rollup" );
};
