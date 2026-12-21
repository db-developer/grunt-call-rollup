/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed plugin into (see src/test/package/90.01.package.spec.js).
 */
"use strict";

module.exports = function( grunt ) {
  grunt.initConfig({
    call_rollup: {
      valid:   { options: { config: "rollup.config.js" }},
      dryrun:  { options: { config: "rollup.dryrun.config.js", dryrun: true }},
      plugins: { options: { config: "rollup.plugins.config.js" }},
      invalid: { options: { }}
    }
  });
  grunt.loadNpmTasks( "grunt-call-rollup" );
};
