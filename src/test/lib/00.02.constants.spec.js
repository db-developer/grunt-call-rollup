/**
 *  src/test/lib/00.02.constants.spec.js: grunt-call-rollup
 *
 *  Tests for lib/constants.js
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

describe( "00.02.constants.spec.js - Testing module 'lib/constants.js'", () => {
  const constants = require( "../../lib/constants" );

  describe( "Testing exports of module 'options/callnpm'", () => {
    it( "Property 'TASKNAME' should exist", () => {
        const taskname = "call_rollup"
        expect( constants.TASKNAME        ).not.to.be( undefined  );
        expect( constants.TASKNAME        ).not.to.be( null       );
        expect( constants.TASKNAME        ).to.be.a(   "string"   );
        expect( constants.TASKNAME === taskname ).to.be.ok(       );
    });
    it( "Property 'TASKDESCRIPTION' should exist", () => {
        const desc = "Run rollup bundler from grunt.";
        expect( constants.TASKDESCRIPTION ).not.to.be( undefined  );
        expect( constants.TASKDESCRIPTION ).not.to.be( null       );
        expect( constants.TASKDESCRIPTION ).to.be.a(   "string"   );
        expect( constants.TASKDESCRIPTION === desc ).to.be.ok(    );
    });
  });

});
