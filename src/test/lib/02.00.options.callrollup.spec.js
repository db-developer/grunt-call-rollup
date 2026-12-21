/**
 *  © 2024, slashlib.org.
 */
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

  describe( "Testing function 'toArgs' of module 'options/callrollup'", () => {
    it( "should be callable without parameter 'grunt' {grunt} but get rejected", ( done ) => {
        const errmsg  = "callrollup.js - Function 'toArgs': missing parameter 'grunt'.";
        expect(() => { callrollup.toArgs()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable without parameter 'task' {task} but get rejected", ( done ) => {
        const errmsg  = "callrollup.js - Function 'toArgs': missing parameter 'task'.";
        expect(() => { callrollup.toArgs( env.grunt )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and resolve", ( done ) => {
        expect(() => { callrollup.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value ).to.be.an( "object" );
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    /** *******************************************************************************************
     *
     *  Test options...
     *
     */// *****************************************************************************************
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve", ( done ) => {
        expect(() => { callrollup.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value ).to.be.an( "object" );
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve", ( done ) => {
        expect(() => { callrollup.toArgs( env.grunt, env.task )
                            .then(( value ) => {
                                    // console.log( value );
                                    expect( value        ).to.be.an( "object"  );
                                    expect( value.config ).to.be.a(  "string"  );
                                    expect( value.dryrun ).to.be.a(  "boolean" );
                                    done();
                             })
                            .catch(( error ) => { done( error ); })
                     }).not.to.throwException();
    });
    it( "should deep clone passed options object using structuredClone", (done) => {
        // Original options object
        const originalOptions = {
          config:   "rollup.config.js",
          dryrun:   true,
          override: { nested: { foo: "bar" }}
        };

        callrollup.toArgs(env.grunt, env.task, originalOptions)
          .then((cloned) => {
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

            done();
          })
          .catch(done);
    });
    it( "should validate a passed options object and get rejected for an invalid value (#89)", ( done ) => {
        callrollup.toArgs( env.grunt, env.task, { config: "" })
          .then(( value ) => { done( new Error( "Should be rejected!" )); },
                ( error ) => {
                  expect( error ).to.be.a( TypeError );
                  expect( error.message ).to.be( `${ MSG_CONFIG } ''` );
                  done();
           })
          .catch( done );
    });
  });
});
