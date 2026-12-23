/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed plugin into (see src/test/package/90.01.package.spec.js).
 *
 *  The task-level options and the targets 'always', 'treeshake', 'dotted',
 *  'envdryrun' and 'json' are the examples of the README (#142).
 */
"use strict";

module.exports = function( grunt ) {
  grunt.initConfig({
    call_rollup: {
      options:   { config: ".config/rollup.config.js" },
      always:    { options: { dryrun: false, override: { output: { format: "es" }}}},
      treeshake: { options: { override: { treeshake: false }}},
      dotted:    { options: { override: { "output.format": "es" }}},
      envdryrun: { options: { dryrun: process.env.ROLLUP_DRYRUN === "true" }},
      json:      { options: { config: "rollup.config.json" }},
      valid:     { options: { config: "rollup.config.js" }},
      dryrun:    { options: { config: "rollup.dryrun.config.js", dryrun: true }},
      plugins:   { options: { config: "rollup.plugins.config.js" }},
      invalid:   { options: { config: null }}
    }
  });
  grunt.loadNpmTasks( "grunt-call-rollup" );
};
