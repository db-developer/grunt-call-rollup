/**
 *  Copy of the usage example of the README in the empty project of the task
 *  "test_package": the task-level options and the target 'always'. The
 *  Gruntfile loads it in place of load-grunt-config-files. The test
 *  00.03.readme.spec.js compares it with the README (#201).
 */
"use strict";

module.exports = function ( grunt, options ) {
  return {
    options: {
      config: ".config/rollup.config.js" // path to Rollup configuration file
    },
    always: { // target 'always' of Grunt multitask 'call_rollup'
      options: {
        dryrun: false,  // runs Rollup, also with DRYRUN=true
        override: {     // Rollup's command-line options
          output: { format: "es" }
        }
      }
    }
  };
};
