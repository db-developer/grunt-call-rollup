/**
 *  src/test/lib/09.00.index.spec.js: grunt-call-rollup
 *
 *  Tests for lib/index.js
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

const expect    = require( "expect.js"   );

describe( "09.00.index.spec.js - Testing module 'lib/index.js'", () => {
  const idx     = require( "../../lib/index" );

  describe( "Testing exports of module 'index'", () => {
    it( "Function 'registerMultiTask' should exist", () => {
        expect( idx.registerMultiTask ).not.to.be( undefined  );
        expect( idx.registerMultiTask ).not.to.be( null       );
        expect( idx.registerMultiTask ).to.be.a(   "function" );
    });
  });
});
