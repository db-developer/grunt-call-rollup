/**
 *  src/test/lib/01.01.utils.logmessage.spec.js: grunt-call-rollup
 *
 *  Tests for function logmessage of lib/utils.js (#146): the parameters
 *  options and warnings, also null and undefined; a configuration that
 *  JSON.stringify cannot show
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

const expect    = require( "expect.js" );

describe( "01.01.utils.logmessage.spec.js - Testing function 'logmessage' of module 'lib/utils.js' (#146)", () => {
  const utils    = require( "../../lib/utils" );
  const LOGINTRO = "Will execute: rollup with config";

  it( "should show options and warnings as JSON", () => {
      expect( utils.logmessage([{ input: "a.js" }], { count: 0 }))
            .to.be( `${ LOGINTRO } {"options":[{"input":"a.js"}],"warnings":{"count":0}}` );
  });
  it( "should drop the functions of the configuration", () => {
      expect( utils.logmessage([{ input: "a.js", plugins: [{ name: "p", load() { }}]}], { flush() { }}))
            .to.be( `${ LOGINTRO } {"options":[{"input":"a.js","plugins":[{"name":"p"}]}],"warnings":{}}` );
  });
  it( "should show null for 'options' and 'warnings' that are null", () => {
      expect( utils.logmessage( null, null )).to.be( `${ LOGINTRO } {"options":null,"warnings":null}` );
  });
  it( "should leave out 'options' and 'warnings' that are undefined", () => {
      expect( utils.logmessage( undefined, undefined )).to.be( `${ LOGINTRO } {}` );
  });
  it( "should say why a configuration with a cycle cannot be shown", () => {
      const options = [{ input: "a.js" }];
      options[ 0 ].self = options[ 0 ];
      const message = utils.logmessage( options, { });
      expect( message ).to.match( /^Will execute: rollup with config \(the configuration cannot be shown: [\s\S]+\)$/ );
      expect( message ).to.contain( "circular" );
  });
});
