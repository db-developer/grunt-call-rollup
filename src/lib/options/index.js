/**
 *  src/lib/options/index.js: grunt-call-rollup
 *
 *  Interface of the options modules.
 *
 *  @module grunt-call-rollup/options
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

const callrollup = require( "./callrollup" );

/**
 *  Converts task-specific options for the `call_rollup` task into
 *  a plain options object used for executing Rollup.
 *
 *  This is a re-export of function [toArgs]{@link module:grunt-call-rollup/options/callrollup.toArgs}
 *  published by module [options/callrollup]{@link module:grunt-call-rollup/options/callrollup}
 *
 *  @function module:grunt-call-rollup/options.toArgs
 *  @param   {grunt}        grunt    The Grunt runtime instance
 *  @param   {grunt.task}   task     The current Grunt task instance
 *  @param   {Object}      [options] Optional task options override
 *  @returns {Object}                Resolved options object
 */
module.exports.toArgs = callrollup.toArgs