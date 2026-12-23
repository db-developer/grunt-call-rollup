/**
 *  src/lib/utils.js: grunt-call-rollup
 *
 *  Helper functions of the tasks module: the log message of the loaded
 *  Rollup configuration.
 *
 *  @module grunt-call-rollup/utils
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

/**
 *  String table initializer
 *  @ignore
 */
function _init_STRINGS() {
  return {
    LOGINTRO:                     "Will execute: rollup with config",
    NOTSHOWN:                     "the configuration cannot be shown"
  };
}

/**
 *  String table
 *  @ignore
 */
const _STRINGS = _init_STRINGS();

/**
 *  Builds the log message of the loaded Rollup configuration.
 *
 *  `JSON.stringify` drops the functions of the configuration. If it fails
 *  (e.g. for a configuration with a cycle), the message says that the
 *  configuration cannot be shown, and why; the task goes on (#89).
 *
 *  @function module:grunt-call-rollup/utils.logmessage
 *  @param   {Object[]} [options]   The loaded Rollup configuration
 *  @param   {Object}   [warnings]  The warnings object of `loadConfigFile`
 *  @returns {string}               The log message; `null` is shown as
 *                                  `null`, `undefined` is left out
 */
module.exports.logmessage = function logmessage( options, warnings ) {
  try   { return `${ _STRINGS.LOGINTRO } ${ JSON.stringify({ options, warnings }) }`; }
  catch ( error ) { return `${ _STRINGS.LOGINTRO } (${ _STRINGS.NOTSHOWN }: ${ error.message })`; }
}
