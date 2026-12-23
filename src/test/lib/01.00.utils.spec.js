/**
 *  src/test/lib/01.00.utils.spec.js: grunt-call-rollup
 *
 *  Tests for lib/utils.js: the module loads, its exports exist (#146)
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

describe( "01.00.utils.spec.js - Testing module 'lib/utils.js'", () => {
  const utils = require( "../../lib/utils" );

  describe( "Testing exports of module 'utils' (#146)", () => {
    it( "Function 'logmessage' should exist", () => {
        expect( utils.logmessage ).not.to.be( undefined  );
        expect( utils.logmessage ).not.to.be( null       );
        expect( utils.logmessage ).to.be.a(   "function" );
    });
  });
});
