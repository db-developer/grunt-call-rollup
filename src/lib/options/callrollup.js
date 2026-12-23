/**
 *  src/lib/options/callrollup.js: grunt-call-rollup
 *
 *  Reads and validates the options of the task and converts them into the
 *  options object used for executing Rollup.
 *
 *  @module grunt-call-rollup/options/callrollup
 *
 *//*
 *  © 2024 - 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const utilmodule = require( "node:util" );

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  const errormsg  = `callrollup.js - Function 'toArgs': missing parameter`;
  const invalid   = "Invalid value for";

  return {
    ERROR_MSG_MISSING_GRUNT:          `${ errormsg } 'grunt'.`,
    ERROR_MSG_MISSING_TASK:           `${ errormsg } 'task'.`,
    ERROR_MSG_INVALID_CONFIG:         `${ invalid } option 'config': expected a non-empty string, got`,
    ERROR_MSG_INVALID_DRYRUN:         `${ invalid } option 'dryrun': expected true or false, got`,
    ERROR_MSG_INVALID_DRYRUN_ENV:     `${ invalid } environment variable 'DRYRUN': expected "true" or "false", got`
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Default options of the `call_rollup` task. `config` is required and
 *  has no default; `override` is not set by default (#89).
 *  @ignore
 */
const _DEFAULTS = {
  dryrun: false   // dry run: only log the loaded Rollup configuration
};

/**
 *  Values of the environment variable `DRYRUN` and their meaning (#89).
 *  @ignore
 */
const _DRYRUN_ENV = { "true": true, "false": false };

/**
 *  Returns the default options for the `call_rollup` task.
 *
 *  Every call returns a new object. `config` is a required option and has
 *  no default (#89).
 *
 *  @function module:grunt-call-rollup/options/callrollup.getOptions
 *  @returns {Object} default options object
 *  @property {boolean}       dryrun  `false`: Rollup runs and writes every output
 */
module.exports.getOptions = function getOptions() {
  return { ..._DEFAULTS };
}

/**
 *  Validates the option `config`, the path of the Rollup configuration
 *  file. It is a required option: only a non-empty string is valid (#89).
 *  Whether the file exists is decided by Rollup.
 *
 *  @function module:grunt-call-rollup/options/callrollup.getConfig
 *  @param   {string} value  The value of the option `config`
 *  @returns {string}        `value`, unchanged
 *  @throws  {TypeError}     If `value` is not a non-empty string (also if
 *                           it is not set, `undefined`, `null` or `false`)
 */
module.exports.getConfig = function getConfig( value ) {
  if (( typeof value !== "string" ) || ( value.length === 0 )) {
       throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_CONFIG } ${ utilmodule.inspect( value ) }` );
  }
  return value;
}

/**
 *  Determines whether the task runs as a dry run (#89). The first of
 *  these that is set applies:
 *
 *  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
 *     count as not set;
 *  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
 *     or `""` counts as not set;
 *  3. the default `false`.
 *
 *  `DRYRUN` is read only if the option is not set.
 *
 *  @function module:grunt-call-rollup/options/callrollup.getDryrun
 *  @param   {boolean|null} [value]  The value of the option `dryrun`
 *  @returns {boolean}               `true` for a dry run
 *  @throws  {TypeError}             If `value` is neither `true`, `false`,
 *                                   `null` nor `undefined`, or if the option
 *                                   is not set and `DRYRUN` is neither
 *                                   `"true"`, `"false"` nor `""`. Strings
 *                                   are not accepted as option values.
 */
module.exports.getDryrun = function getDryrun( value ) {
  if (( value !== undefined ) && ( value !== null )) {
    if ( typeof value !== "boolean" ) {
         throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_DRYRUN } ${ utilmodule.inspect( value ) }` );
    }
    return value;
  }

  const env = process.env.DRYRUN;
  if (( env === undefined ) || ( env === "" )) { return _DEFAULTS.dryrun; }
  if ( !Object.hasOwn( _DRYRUN_ENV, env )) {
       throw new TypeError( `${ _STRINGS.ERROR_MSG_INVALID_DRYRUN_ENV } ${ utilmodule.inspect( env ) }` );
  }
  return _DRYRUN_ENV[ env ];
}

/**
 *  Returns the option `override`, which Rollup merges as its command-line
 *  options. It is not checked: Rollup decides about it (#89).
 *
 *  @function module:grunt-call-rollup/options/callrollup.getOverride
 *  @param   {*}      [value]  The value of the option `override`
 *  @returns {*}               `undefined` for `null`, otherwise `value` unchanged
 */
module.exports.getOverride = function getOverride( value ) {
  return ( value === null ) ? undefined : value;
}

/**
 *  Validates a set of task options and returns the effective options.
 *  Unknown keys are dropped. `values` is not copied: pass a copy, not
 *  Grunt's object.
 *
 *  @function module:grunt-call-rollup/options/callrollup.resolve
 *  @param   {Object} values  The task options (a copy, not Grunt's object)
 *  @returns {{config: string, dryrun: boolean, override: *}} A new object
 *                            with the effective options
 *  @throws  {TypeError}      If an option has an invalid value (see `getConfig`,
 *                            `getDryrun`), or if `values` is `null` or `undefined`
 */
module.exports.resolve = function resolve( values ) {
  return {
    config:   module.exports.getConfig(   values.config   ),
    dryrun:   module.exports.getDryrun(   values.dryrun   ),
    override: module.exports.getOverride( values.override )
  };
}

/**
 *  Returns the effective options of the current target of the
 *  `call_rollup` task: `config`, `dryrun` and `override`, validated as
 *  described for their functions. Unknown keys are dropped.
 *
 *  The options of `task.options()` are deep-copied first, so neither the
 *  task configuration nor the defaults are changed; every call returns a
 *  new object. The copy is made with `structuredClone`, which rejects a
 *  function anywhere in the options; the task has no check of its own for
 *  functions (#144).
 *
 *  @function module:grunt-call-rollup/options/callrollup.getTaskOptions
 *  @param   {grunt.task} task  The current Grunt task instance
 *  @returns {{config: string, dryrun: boolean, override: *}} Resolved task options
 *  @throws  {DOMException}     `DataCloneError`, if the options hold a function
 *  @throws  {TypeError}        If `config` or `dryrun` has an invalid value,
 *                              or `DRYRUN` is invalid (see `getConfig`, `getDryrun`)
 */
module.exports.getTaskOptions = function getTaskOptions(task) {
  return module.exports.resolve( structuredClone( task.options()));
}

/**
 *  Converts task-specific options for the `call_rollup` task into
 *  a plain options object used for executing Rollup.
 *
 *  If an `options` object is provided explicitly, it is deep-cloned
 *  using `structuredClone()` and validated like the task options.
 *  Otherwise, task options are resolved via `getTaskOptions()`.
 *
 *  @function module:grunt-call-rollup/options/callrollup.toArgs
 *  @param   {grunt}        grunt    The Grunt runtime instance
 *  @param   {grunt.task}   task     The current Grunt task instance
 *  @param   {Object}      [options] Optional task options override
 *  @returns {Object}                Resolved options object
 *  @throws  {Error}                 If required parameters are missing
 *  @throws  {TypeError}             If an option has an invalid value (see `getTaskOptions`)
 */
module.exports.toArgs = function toArgs(grunt, task, options) {
  if (grunt === null || grunt === undefined) {
    throw new Error(_STRINGS.ERROR_MSG_MISSING_GRUNT);
  }
  if (task === null || task === undefined) {
    throw new Error(_STRINGS.ERROR_MSG_MISSING_TASK);
  }

  return options ? module.exports.resolve( structuredClone( options )) : module.exports.getTaskOptions( task );
}
