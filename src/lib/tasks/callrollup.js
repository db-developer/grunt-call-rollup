/**
 * lib/tasks/callrollup.js: grunt-call-rollup
 * 
 * Implements the core logic of the `call_rollup` Grunt multitask.
 *
 * This module provides functions for loading Rollup, reading config files,
 * preparing task options, executing Rollup bundles, and registering the task.
 *
 * @module grunt-call-rollup/tasks/callrollup
 *
 *//*
 *  © 2024, db-developer.
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const constants =  require( "../constants" );
const options   =  require( "../options"   );

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  const execute           = "execute";
  const config            = "config";
  const missingproperty   = "Missing property";
  const rollup            = "rollup";

  return {
    ERROR_MSG_MISSING_OBJ:        `${ execute }: ${ missingproperty } 'obj'.`,
    LOGINTRO:                     `Will ${ execute }: ${ rollup } with ${ config }`,
    NOTSHOWN:                     "the configuration cannot be shown",
    PACKAGE:                      `${ rollup }`,
    VERBOSE:                      "verbose"
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Loads a Node.js package, defaulting to `rollup`.
 *
 *  This function attempts to `require()` the given package name and
 *  resolves the module. If the package cannot be found, the promise
 *  is rejected and an optional Grunt error is logged.
 *
 *  @async
 *  @function module:grunt-call-rollup/tasks/callrollup.getPackage
 *  @param {grunt} grunt - The Grunt runtime instance, used for logging errors.
 *  @param {string} [pkg="rollup"] - The name of the package to require.
 *  @returns {Promise<Object>} Resolves with the required module.
 *  @throws {Error} If the package cannot be loaded.
 */
module.exports.getPackage = async function getPackage(grunt, pkg = _STRINGS.PACKAGE) {
  try { return require(pkg); } 
  catch (error) {
    if (grunt) {
      grunt.log.error(`missing dependency '${pkg}'`, error);
    }
    throw error;
  }
}

/**
 *  Loads and parses a Rollup configuration file.
 *
 *  This function attempts to load a Rollup config file (JS or JSON) using
 *  Rollup's `loadConfigFile` helper. Optional `cmdline` parameters can
 *  override configuration entries.
 *
 *  All warnings emitted by Rollup during config loading are flushed.
 *
 *  Both parameters are passed to Rollup unchanged: the options module has
 *  validated `config`, and Rollup decides about `cmdline` (#89).
 *
 *  @async
 *  @function module:grunt-call-rollup/tasks/callrollup.readConfig
 *  @param {grunt} grunt - The Grunt runtime instance, used for logging errors.
 *  @param {string} config - Path to the Rollup configuration file.
 *  @param {Object} [cmdline] - Optional command-line overrides for configuration.
 *  @returns {Promise<{options: Object[], warnings: Object}>} Resolves with
 *          the loaded configuration and warnings object.
 *  @throws {Error} If Rollup cannot load the configuration.
 */
module.exports.readConfig = async function readConfig(grunt, config, cmdline) {
  const { loadConfigFile } = await module.exports.getPackage(grunt, "rollup/loadConfigFile");

  const { options, warnings } = await loadConfigFile(config, cmdline);
  warnings.flush();

  return { options, warnings };
}

/**
 *  Builds the log message of the loaded Rollup configuration.
 *
 *  `JSON.stringify` drops the functions of the configuration. If it fails
 *  (e.g. for a configuration with a cycle), the message says that the
 *  configuration cannot be shown, and why; the task goes on (#89).
 *
 *  @ignore
 *  @param   {Object[]} options   The loaded Rollup configuration
 *  @param   {Object}   warnings  The warnings object of `loadConfigFile`
 *  @returns {string}             The log message
 */
function _logmessage( options, warnings ) {
  try   { return `${ _STRINGS.LOGINTRO } ${ JSON.stringify({ options, warnings }) }`; }
  catch ( error ) { return `${ _STRINGS.LOGINTRO } (${ _STRINGS.NOTSHOWN }: ${ error.message })`; }
}

/**
 * Executes the Rollup bundler using the provided task options.
 *
 * This function performs the following steps:
 *   1. Validates the presence of the `obj` wrapper; its properties have
 *      been validated by the options module (#89).
 *   2. Loads the Rollup configuration via `readConfig`.
 *   3. If `dryrun` is true, only logs the loaded configuration.
 *   4. Otherwise, logs it with `--verbose`, loads the Rollup package and
 *      executes each bundle.
 *
 * The log message is built only when it is logged. If it cannot be built,
 * it says so, and the task goes on (#89).
 *
 *  @async
 *  @function module:grunt-call-rollup/tasks/callrollup.execute
 *  @param {grunt} grunt - The Grunt runtime instance for logging.
 *  @param {grunt.task} task - The current Grunt task instance.
 *  @param {Object} obj - Wrapper object containing `config`, `override`, and `dryrun` properties.
 *  @param {string} obj.config - Path to the Rollup config file.
 *  @param {Object} [obj.override] - Optional command-line overrides for the configuration.
 *  @param {boolean} [obj.dryrun=false] - If true, only prints the planned execution without running Rollup.
 *  @returns {Promise<Object>} Resolves with either the original `obj` (for dryrun) or the Rollup instance.
 *  @throws {Error} If `obj` is missing, or if configuration loading or Rollup fails.
 */
module.exports.execute = async function execute(grunt, task, obj) {
  if (!obj) {
    throw new Error(_STRINGS.ERROR_MSG_MISSING_OBJ);
  }

  // Load config and get options
  const { options, warnings } = await module.exports.readConfig(grunt, obj.config, obj.override);

  if (obj.dryrun === true) {
    grunt.log.ok( _logmessage( options, warnings ));
    return obj;
  }

  if ( grunt.option( _STRINGS.VERBOSE )) {
       grunt.verbose.ok( _logmessage( options, warnings ));
  }

  // Load Rollup package
  const rollup = await module.exports.getPackage(grunt, _STRINGS.PACKAGE);

  // Execute each bundle
  for (const optionsObj of options) {
    const bundle = await rollup.rollup(optionsObj);
    await Promise.all(optionsObj.output.map(bundle.write));
  }

  return rollup;
}

/**
 *  Runs the `call_rollup` task for the given Grunt task instance.
 *
 *  This function performs the full execution pipeline:
 *    1. Converts task-specific options into an options object via `toArgs`.
 *    2. Executes Rollup with the resolved options using `execute`.
 *
 *  It returns a Promise that resolves once the task has completed, either
 *  successfully or with a Rollup instance.
 *
 *  @async
 *  @function module:grunt-call-rollup/tasks/callrollup.runTask
 *  @param {grunt} grunt - The Grunt runtime instance.
 *  @param {grunt.task} task - The current Grunt task instance.
 *  @returns {Promise<Object>} Resolves with the Rollup instance or task options, depending on execution.
 *  @throws {Error} If option resolution or Rollup execution fails.
 */
module.exports.runTask = async function runTask(grunt, task) {
  const obj = await options.toArgs(grunt, task);
  return module.exports.execute(grunt, task, obj);
}

/**
 *  Error message used when the Grunt instance is missing.
 *  @ignore
 */
const MSG_GRUNT_EXPECTED = "createTaskFunction: missing parameter 'grunt'";

/**
 *  Creates the function Grunt calls when the `call_rollup` task runs.
 *
 *  Grunt ignores a Promise returned by a task function. The created
 *  function therefore marks itself as asynchronous with `this.async()`
 *  and finishes the task only after `run` has settled: with `done()` if
 *  it resolves, with `done( false )` after logging the error if it
 *  rejects or throws.
 *
 *  @function createTaskFunction
 *  @memberof module:grunt-call-rollup/tasks/callrollup
 *  @param {grunt} grunt - The Grunt runtime instance passed to `run`.
 *  @param {Function} [run] - Runs the task and returns a Promise; defaults to `runTask`.
 *  @returns {Function} The task function; Grunt calls it with the task as `this`.
 *  @throws {TypeError} If `grunt` is missing.
 */
module.exports.createTaskFunction = function createTaskFunction( grunt, run ) {
  if ( ! grunt ) { throw new TypeError( MSG_GRUNT_EXPECTED ); }
  return function taskFunction() {
    const task   = this;
    const done   = task.async();
    const runner = run ?? module.exports.runTask;
    Promise.resolve().then(() => runner( grunt, task ))
                     .then((       ) => { done(); },
                           ( error ) => { grunt.log.error( error ); done( false ); });
  };
}

/**
 *  Registers the `call_rollup` multitask with Grunt.
 *
 *  This is the main integration point for `grunt-call-rollup` in a Gruntfile.
 *  The task function comes from `createTaskFunction`: it delegates to
 *  `runTask`, lets Grunt wait until the run has finished, and logs and
 *  fails the task if the run fails.
 *
 *  @function registerMultiTask
 *  @memberof module:grunt-call-rollup/tasks/callrollup
 *  @param {grunt} grunt - The Grunt runtime instance.
 */
module.exports.registerMultiTask = function registerMultiTask( grunt ) {
  grunt.registerMultiTask( constants.TASKNAME, constants.TASKDESCRIPTION,
                           module.exports.createTaskFunction( grunt ));
}
