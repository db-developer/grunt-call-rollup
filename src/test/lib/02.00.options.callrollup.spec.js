/**
 *  src/test/lib/02.00.options.callrollup.spec.js: grunt-call-rollup
 *
 *  Tests for lib/options/callrollup.js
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

const util      = require( "node:util"   );
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "02.00.options.callrollup.spec.js - Testing module 'lib/options/callrollup.js'", () => {
  let env;
  let dryrunenv;

  // mocha waits for the hook, so no test runs before the test environment is resolved (#58)
  // the environment variable DRYRUN is removed while these tests run and restored afterwards (#89)
  before( async () => {
    env       = await constants.env;
    dryrunenv = process.env.DRYRUN;
    delete process.env.DRYRUN;
  });
  after(() => {
    if ( dryrunenv === undefined ) { delete process.env.DRYRUN;    }
    else                           { process.env.DRYRUN = dryrunenv; }
  });

  const callrollup = require( "../../lib/options/callrollup" );

  // runs 'fn' with the environment variable DRYRUN set to 'value' ('undefined': not set)
  function withDryrunEnv( value, fn ) {
    const original = process.env.DRYRUN;
    if ( value === undefined ) { delete process.env.DRYRUN;  }
    else                       { process.env.DRYRUN = value; }
    try     { return fn(); }
    finally {
      if ( original === undefined ) { delete process.env.DRYRUN;   }
      else                          { process.env.DRYRUN = original; }
    }
  }

  // task stub: provides only 'options()' (#89)
  const taskstub = ( values ) => ({ options: () => values });

  // expects 'fn' to throw a TypeError with message 'errmsg'
  function expectTypeError( fn, errmsg ) {
    expect( fn ).to.throwException(( error ) => {
      expect( error ).to.be.a( TypeError );
      expect( error.message ).to.be( errmsg );
    });
  }

  const MSG_CONFIG = "Invalid value for option 'config': expected a non-empty string, got";
  const MSG_DRYRUN = "Invalid value for option 'dryrun': expected true or false, got";
  const MSG_ENV    = "Invalid value for environment variable 'DRYRUN': expected \"true\" or \"false\", got";

  // invalid values of 'config' (#89); 'not set' is tested with an empty options object
  const INVALID_CONFIG = [ undefined, null, false, true, "", 0, 1, { }, [ ], [ "rollup.config.js" ],
                           new String( "rollup.config.js" ), () => "rollup.config.js" ];

  // invalid values of option 'dryrun' (#89)
  const INVALID_DRYRUN = [ "true", "false", "", 0, 1, { }, [ ], new Boolean( true ) ];

  // invalid values of the environment variable DRYRUN (#89)
  const INVALID_ENV    = [ "1", "0", "yes", "no", "TRUE", "False", " true" ];

  describe( "Testing function 'getConfig' of module 'options/callrollup' (#89)", () => {
    it( "Function 'getConfig' should exist", () => {
        expect( callrollup.getConfig ).to.be.a( "function" );
    });
    it( "should return a non-empty string unchanged", () => {
        expect( callrollup.getConfig( "rollup.config.js" )).to.be( "rollup.config.js" );
    });
    INVALID_CONFIG.forEach(( value ) => {
      it( `should throw a TypeError for ${ util.inspect( value ) }`, () => {
          expectTypeError(() => { callrollup.getConfig( value ); },
                          `${ MSG_CONFIG } ${ util.inspect( value ) }` );
      });
    });
  });

  describe( "Testing function 'getDryrun' of module 'options/callrollup' (#89)", () => {
    it( "Function 'getDryrun' should exist", () => {
        expect( callrollup.getDryrun ).to.be.a( "function" );
    });
    describe( "without environment variable DRYRUN", () => {
      [ true, false ].forEach(( value ) => {
        it( `should return ${ value } for ${ value }`, () => {
            expect( withDryrunEnv( undefined, () => callrollup.getDryrun( value ))).to.be( value );
        });
      });
      [ undefined, null ].forEach(( value ) => {
        it( `should return the default false for ${ value }`, () => {
            expect( withDryrunEnv( undefined, () => callrollup.getDryrun( value ))).to.be( false );
        });
      });
      INVALID_DRYRUN.forEach(( value ) => {
        it( `should throw a TypeError for ${ util.inspect( value ) }`, () => {
            expectTypeError(() => { withDryrunEnv( undefined, () => callrollup.getDryrun( value )); },
                            `${ MSG_DRYRUN } ${ util.inspect( value ) }` );
        });
      });
    });
    describe( "with environment variable DRYRUN", () => {
      [ undefined, null ].forEach(( value ) => {
        it( `should return true for option ${ value } and DRYRUN "true"`, () => {
            expect( withDryrunEnv( "true",  () => callrollup.getDryrun( value ))).to.be( true  );
        });
        it( `should return false for option ${ value } and DRYRUN "false"`, () => {
            expect( withDryrunEnv( "false", () => callrollup.getDryrun( value ))).to.be( false );
        });
        it( `should return the default false for option ${ value } and DRYRUN ""`, () => {
            expect( withDryrunEnv( "",      () => callrollup.getDryrun( value ))).to.be( false );
        });
      });
      it( "should return false for option false although DRYRUN is \"true\"", () => {
          expect( withDryrunEnv( "true",  () => callrollup.getDryrun( false ))).to.be( false );
      });
      it( "should return true for option true although DRYRUN is \"false\"", () => {
          expect( withDryrunEnv( "false", () => callrollup.getDryrun( true  ))).to.be( true  );
      });
      INVALID_ENV.forEach(( value ) => {
        it( `should throw a TypeError for option undefined and DRYRUN ${ util.inspect( value ) }`, () => {
            expectTypeError(() => { withDryrunEnv( value, () => callrollup.getDryrun( undefined )); },
                            `${ MSG_ENV } ${ util.inspect( value ) }` );
        });
        it( `should not read DRYRUN ${ util.inspect( value ) } if the option is set`, () => {
            expect( withDryrunEnv( value, () => callrollup.getDryrun( true ))).to.be( true );
        });
      });
      it( "should report the invalid option before an invalid DRYRUN", () => {
          expectTypeError(() => { withDryrunEnv( "yes", () => callrollup.getDryrun( "true" )); },
                          `${ MSG_DRYRUN } 'true'` );
      });
    });
  });

  describe( "Testing function 'getOverride' of module 'options/callrollup' (#89)", () => {
    it( "Function 'getOverride' should exist", () => {
        expect( callrollup.getOverride ).to.be.a( "function" );
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should return undefined for ${ value }`, () => {
          expect( callrollup.getOverride( value )).to.be( undefined );
      });
    });
    [ { treeshake: false }, { "output.format": "es" }, "blubb", 0, false, [ ]].forEach(( value ) => {
      it( `should pass ${ util.inspect( value ) } on unchanged`, () => {
          expect( callrollup.getOverride( value )).to.be( value );
      });
    });
  });

  describe( "Testing function 'resolve' of module 'options/callrollup' (#146)", () => {
    it( "Function 'resolve' should exist", () => {
        expect( callrollup.resolve ).not.to.be( undefined  );
        expect( callrollup.resolve ).not.to.be( null       );
        expect( callrollup.resolve ).to.be.a(   "function" );
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should throw a TypeError if 'values' is ${ value }`, () => {
          expect(() => { callrollup.resolve( value ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
          });
      });
    });
    it( "should return a new object with config, dryrun and override", () => {
        const override = { treeshake: false };
        const values   = { config: "rollup.config.js", dryrun: true, override, unknown: 1 };
        const value    = callrollup.resolve( values );
        expect( value ).to.eql({ config: "rollup.config.js", dryrun: true, override });
        expect( value ).not.to.be( values );
        expect( value.override ).to.be( override );
    });
    it( "should apply the defaults for options that are not set", () => {
        expect( withDryrunEnv( undefined, () => callrollup.resolve({ config: "rollup.config.js" })))
              .to.eql({ config: "rollup.config.js", dryrun: false, override: undefined });
    });
    it( "should throw a TypeError for an invalid option 'config'", () => {
        expectTypeError(() => { callrollup.resolve({ config: "" }); }, `${ MSG_CONFIG } ''` );
    });
  });

  describe( "Testing function 'getTaskOptions' of module 'options/callrollup' with a task stub (#89)", () => {
    it( "should return config, dryrun and override of valid options", () => {
        const override = { treeshake: false };
        const value    = callrollup.getTaskOptions(
                           taskstub({ config: "rollup.config.js", dryrun: true, override }));
        expect( value ).to.eql({ config: "rollup.config.js", dryrun: true, override });
    });
    it( "should apply the defaults for options that are not set", () => {
        const value = callrollup.getTaskOptions( taskstub({ config: "rollup.config.js" }));
        expect( value ).to.eql({ config: "rollup.config.js", dryrun: false, override: undefined });
    });
    it( "should apply the defaults for options set to null", () => {
        const value = callrollup.getTaskOptions(
                        taskstub({ config: "rollup.config.js", dryrun: null, override: null }));
        expect( value ).to.eql({ config: "rollup.config.js", dryrun: false, override: undefined });
    });
    it( "should take dryrun from DRYRUN if the option is not set", () => {
        const value = withDryrunEnv( "true", () => callrollup.getTaskOptions(
                        taskstub({ config: "rollup.config.js" })));
        expect( value.dryrun ).to.be( true );
    });
    it( "should drop unknown keys", () => {
        const value = callrollup.getTaskOptions(
                        taskstub({ config: "rollup.config.js", unknown: 1, dryRun: true }));
        expect( Object.keys( value ).sort()).to.eql([ "config", "dryrun", "override" ]);
        expect( value.dryrun ).to.be( false );
    });
    it( "should throw a TypeError if option 'config' is not set", () => {
        expectTypeError(() => { callrollup.getTaskOptions( taskstub({ })); },
                        `${ MSG_CONFIG } undefined` );
    });
    it( "should throw a TypeError for an invalid option 'config'", () => {
        expectTypeError(() => { callrollup.getTaskOptions( taskstub({ config: false })); },
                        `${ MSG_CONFIG } false` );
    });
    it( "should throw a TypeError for an invalid option 'dryrun'", () => {
        expectTypeError(() => { callrollup.getTaskOptions(
                                  taskstub({ config: "rollup.config.js", dryrun: "true" })); },
                        `${ MSG_DRYRUN } 'true'` );
    });
    it( "should throw a TypeError for an invalid DRYRUN", () => {
        expectTypeError(() => { withDryrunEnv( "yes", () => callrollup.getTaskOptions(
                                  taskstub({ config: "rollup.config.js" }))); },
                        `${ MSG_ENV } 'yes'` );
    });
    // a function anywhere in the options makes structuredClone fail before any
    // option is checked: the task has no check of its own for functions (#144)
    [[ "as option 'config'",       { config: () => "rollup.config.js" }],
     [ "inside option 'override'", { config: "rollup.config.js", override: { plugins: [ () => ({ }) ]}}],
     [ "under an unknown key",     { config: "rollup.config.js", unknown: () => 1 }]
    ].forEach(([ where, values ]) => {
      it( `should throw a DataCloneError for a function ${ where } (#144)`, () => {
          expect(() => { callrollup.getTaskOptions( taskstub( values )); }).to.throwException(( error ) => {
            expect( error.name ).to.be( "DataCloneError" );
          });
      });
    });
    it( "should not change the input and return a new object on every call", () => {
        const input  = { config: "rollup.config.js", dryrun: null, override: { output: { format: "es" }}, other: 1 };
        const copy   = structuredClone( input );
        const task   = taskstub( input );
        const first  = callrollup.getTaskOptions( task );
        const second = callrollup.getTaskOptions( task );
        expect( input  ).to.eql( copy );
        expect( first  ).not.to.be( second );
        expect( first.override ).not.to.be( input.override );
        first.override.output.format = "cjs";
        expect( input.override.output.format ).to.be( "es" );
    });
  });

  describe( "Testing exports of module 'options/callrollup'", () => {
    it( "Function 'getOptions' should exist", () => {
        expect( callrollup.getOptions     ).not.to.be( undefined  );
        expect( callrollup.getOptions     ).not.to.be( null       );
        expect( callrollup.getOptions     ).to.be.a(   "function" );
    });
    it( "Function 'getTaskOptions' should exist", () => {
        expect( callrollup.getTaskOptions ).not.to.be( undefined  );
        expect( callrollup.getTaskOptions ).not.to.be( null       );
        expect( callrollup.getTaskOptions ).to.be.a(   "function" );
    });
    it( "Function 'toArgs' should exist", () => {
        expect( callrollup.toArgs         ).not.to.be( undefined  );
        expect( callrollup.toArgs         ).not.to.be( null       );
        expect( callrollup.toArgs         ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'getOptions' of module 'options/callrollup'", () => {
    it( "should be callable without parameters", () => {
        expect(() => { callrollup.getOptions(); }).not.to.throwException();
    });
    describe( "should return an object literal {object}", () => {
      const value = callrollup.getOptions();
      it( "with property 'dryrun' and without a default for 'config' (#89)", () => {
          expect( value ).to.be.an( "object" );
          expect( Object.keys( value )              ).to.eql([ "dryrun" ]);
          expect( value.dryrun                      ).not.to.be( undefined );
          expect( value.dryrun                      ).not.to.be( null      );
          expect( value.dryrun                      ).to.be.a(   "boolean" );
          expect( value.dryrun === false            ).to.be.ok();
      });
    });
  });

  describe( "Testing function 'getTaskOptions' of module 'options/callrollup'", () => {
    it( "should not be callable without parameters", () => {
        const errmsg = "Cannot read properties of undefined (reading 'options')";
        expect(() => { callrollup.getTaskOptions(); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( errmsg );
        });
    });
    it( "should be callable with parameter 'task' {grunt.task}", () => {
        expect(() => { callrollup.getTaskOptions( env.task ); }).not.to.throwException();
    });
    describe( "should return a value which", () => {
      let value;

      before(() => { value = callrollup.getTaskOptions( env.task ); });
      // console.log( env.task.data );
      // console.log( value );
      it( "should be of type object", () => {
          expect( value ).to.be.an( "object" );
      });
      it( "should provide property 'config'", () => {
          expect( value.config ).not.to.be( undefined );
          expect( value.config ).not.to.be( null      );
          expect( value.config ).to.be.a(   "string"  );
          expect( value.config === "./somewhere/over/the/rainbow.json" ).to.be.ok();
      });
      it( "should provide property 'dryrun'", () => {
          expect( value.dryrun ).not.to.be( undefined );
          expect( value.dryrun ).not.to.be( null      );
          expect( value.dryrun ).to.be.a(   "boolean"  );
          expect( value.dryrun === false ).to.be.ok();
      });
    });
  });

  // toArgs is synchronous: it returns the options object or throws (#103)
  describe( "Testing function 'toArgs' of module 'options/callrollup'", () => {
    const errmsggrunt = "callrollup.js - Function 'toArgs': missing parameter 'grunt'.";
    const errmsgtask  = "callrollup.js - Function 'toArgs': missing parameter 'task'.";

    it( "should be callable without parameter 'grunt' {grunt} but throw", () => {
        expect(() => { callrollup.toArgs(); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsggrunt );
        });
    });
    it( "should be callable with parameter 'grunt' {null} but throw", () => {
        expect(() => { callrollup.toArgs( null, env.task ); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsggrunt );
        });
    });
    it( "should be callable without parameter 'task' {task} but throw", () => {
        expect(() => { callrollup.toArgs( env.grunt ); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsgtask );
        });
    });
    it( "should be callable with parameter 'task' {null} but throw", () => {
        expect(() => { callrollup.toArgs( env.grunt, null ); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsgtask );
        });
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and return an object", () => {
        const value = callrollup.toArgs( env.grunt, env.task );
        expect( value ).not.to.be.a( Promise );
        expect( value ).to.be.an( "object" );
    });
    /** *******************************************************************************************
     *
     *  Test options...
     *
     */// *****************************************************************************************
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {null} and return the task options", () => {
        const value = callrollup.toArgs( env.grunt, env.task, null );
        expect( value        ).to.be.an( "object"  );
        expect( value.config ).to.be.a(  "string"  );
        expect( value.dryrun ).to.be.a(  "boolean" );
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and return config and dryrun", () => {
        const value = callrollup.toArgs( env.grunt, env.task );
        expect( value        ).to.be.an( "object"  );
        expect( value.config ).to.be.a(  "string"  );
        expect( value.dryrun ).to.be.a(  "boolean" );
    });
    it( "should deep clone passed options object using structuredClone", () => {
        // Original options object
        const originalOptions = {
          config:   "rollup.config.js",
          dryrun:   true,
          override: { nested: { foo: "bar" }}
        };

        const cloned = callrollup.toArgs(env.grunt, env.task, originalOptions);
        expect(cloned).to.be.an("object");

        // the reference differs (deep clone)
        expect(cloned).not.to.be(originalOptions);

        // the content is the same
        expect(cloned.config).to.be(originalOptions.config);
        expect(cloned.dryrun).to.be(originalOptions.dryrun);
        expect(cloned.override).to.eql(originalOptions.override);

        // changing the clone does not change the original
        cloned.override.nested.foo = "changed";
        expect(originalOptions.override.nested.foo).to.be("bar");
    });
    it( "should validate a passed options object and throw for an invalid value (#89)", () => {
        expect(() => { callrollup.toArgs( env.grunt, env.task, { config: "" }); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( `${ MSG_CONFIG } ''` );
        });
    });
  });
});
