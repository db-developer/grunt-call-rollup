/**
 *  © 2024, slashlib.org.
 *
 *  Initial tests - to be run in advance to any other test.
 *
 */ // use nodes default assertions
const assert = require( "assert" );
const constants = require( "./00.00.constants" );

describe( "00.01.initial.spec.js", () => {
  // mocha waits for the hook, so no test runs before the test environment is resolved (#58)
  before( async () => { await constants.env; });

  describe( "Testing for prerequisites.", () => {
    it( "Check for availability of assertion library 'expect.js'", () => {
        assert.doesNotThrow(() => {
           require( "expect.js" );
        }, undefined, "Missing assertion framework 'expect.js'" );
    });
    it( "Check for availability of bundeling library 'rollup'", () => {
        assert.doesNotThrow(() => {
           require( "rollup" );
        }, undefined, "Missing bundeling framework 'rollup'" );
    });
  });
  describe( "Testing the peer dependencies (#70).", () => {
    const grunt    = require( "grunt" );
    const pkg      = require( "../../../package.json" );
    const jsonfile = require( "../../../.config/grunt/jsonfile.js" );
    const merge    = jsonfile( grunt, { BUILDDIR: "build" }).build.merge;

    it( "package.json declares grunt and rollup as peer dependencies, open upwards", () => {
        assert.deepStrictEqual( pkg.peerDependencies, { "grunt": ">=1.3.0", "rollup": ">=4.0.0" });
    });
    it( "grunt and rollup are devDependencies, not dependencies", () => {
        for ( const name of [ "grunt", "rollup" ]) {
          assert.strictEqual(( pkg.dependencies || { })[ name ], undefined, `${ name } is a dependency` );
          assert.strictEqual( typeof pkg.devDependencies[ name ], "string", `${ name } is no devDependency` );
        }
    });
    it( "jsonfile:build keeps peerDependencies in build/package.json", () => {
        assert.ok( !Object.prototype.hasOwnProperty.call( merge, "peerDependencies" ),
                   "jsonfile:build removes peerDependencies" );
    });
    it( "jsonfile:build still removes scripts and devDependencies", () => {
        assert.ok( Object.prototype.hasOwnProperty.call( merge, "scripts" ));
        assert.strictEqual( merge.scripts, undefined );
        assert.ok( Object.prototype.hasOwnProperty.call( merge, "devDependencies" ));
        assert.strictEqual( merge.devDependencies, undefined );
    });
  });
});
