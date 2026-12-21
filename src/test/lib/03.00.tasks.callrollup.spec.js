/**
 *  © 2024, slashtasks.org.
 */
const expect    = require( "expect.js"   );
const constants = require( "./00.00.constants" );

describe( "03.00.tasks.callrollup.spec.js - Testing module 'lib/task/callrollup.js'", () => {
  let env;

  // mocha waits for the hook, so no test runs before the test environment is resolved (#58)
  before( async () => { env = await constants.env; });

  const tasks      = require( "../../lib/tasks/callrollup"   );
  const cfgdir     = "src/test/tmp/";

  describe( "Testing exports of module 'callrollup'", () => {
    it( "Function 'execute' should exist", () => {
        expect( tasks.execute    ).not.to.be( undefined  );
        expect( tasks.execute    ).not.to.be( null       );
        expect( tasks.execute    ).to.be.a(   "function" );
    });
    it( "Function 'getPackage' should exist", () => {
        expect( tasks.getPackage ).not.to.be( undefined  );
        expect( tasks.getPackage ).not.to.be( null       );
        expect( tasks.getPackage ).to.be.a(   "function" );
    });
    it( "Function 'readConfig' should exist", () => {
        expect( tasks.readConfig ).not.to.be( undefined  );
        expect( tasks.readConfig ).not.to.be( null       );
        expect( tasks.readConfig ).to.be.a(   "function" );
    });
    it( "Function 'runTask' should exist", () => {
        expect( tasks.runTask    ).not.to.be( undefined  );
        expect( tasks.runTask    ).not.to.be( null       );
        expect( tasks.runTask    ).to.be.a(   "function" );
    });
    it( "Function 'writeAndClose' should exist", () => {
        expect( tasks.writeAndClose ).not.to.be( undefined  );
        expect( tasks.writeAndClose ).not.to.be( null       );
        expect( tasks.writeAndClose ).to.be.a(   "function" );
    });
    it( "Function 'registerMultiTask' should exist", () => {
        expect( tasks.registerMultiTask ).not.to.be( undefined  );
        expect( tasks.registerMultiTask ).not.to.be( null       );
        expect( tasks.registerMultiTask ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'getPackage' of module 'callrollup'", () => {
    it( "should be callable without parameters and resolve", ( done ) => {
        expect(() => { tasks.getPackage()
                            .then(( value  ) => { done()})
                            .catch(( error ) => { done( error )});
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameter 'pkg' and get rejected", ( done ) => {
        const errmsg = "Cannot find module 'hurz'";
        expect(() => { tasks.getPackage( undefined, "hurz" )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error.message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameters 'grunt' and 'pkg' and get rejected", ( done ) => {
        const errmsg = "Cannot find module 'hurz'";
        expect(() => { tasks.getPackage( env.grunt, "hurz" )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error.message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
  });

  describe( "Testing function 'readConfig' of module 'callrollup'", () => {
    // the options module validates 'config' (#89); Rollup rejects a missing path itself
    it( "should be callable without parameters and get rejected by Rollup", ( done ) => {
        const errmsg = "The \"path\" argument must be of type string";
        expect(() => { tasks.readConfig()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error.message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    // 'override' is not checked (#89): Rollup merges it as its command-line options
    it( "should pass parameter 'cmdline' {object} on to Rollup and resolve", ( done ) => {
        expect(() => { tasks.readConfig( undefined, `${ cfgdir }/rollup.test.0.config.js`, { treeshake: false })
                            .then(( value ) => {
                                    expect( value.options[ 0 ].treeshake ).to.be( false );
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameter 'config' and resolve", ( done ) => {
        expect(() => { tasks.readConfig( undefined, `${ cfgdir }/rollup.test.0.config.js`, undefined )
                            .then(( value ) => { 
                                    // console.log( value );
                                    expect( value ).to.be.an( Object );
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
  });

  describe( "Testing function 'execute' of module 'callrollup'", () => {
    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "execute: Missing property 'obj'.";
        expect(() => { tasks.execute()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    // the options module validates 'config' (#89); Rollup rejects a missing path itself
    it( "should be callable with parameter 'obj' { } and get rejected by Rollup", ( done ) => {
        const errmsg  = "The \"path\" argument must be of type string";
        expect(() => { tasks.execute( undefined, undefined, { })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameter 'obj' { config: } and get rejected", ( done ) => {
        const errmsg  = "Cannot read properties of undefined (reading 'log')";
        expect(() => { tasks.execute( undefined, undefined, { dryrun: true, config: `${ cfgdir }/rollup.test.0.config.js` })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( TypeError );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameters 'grunt' and 'obj' { dryrun, config: } and resolve", ( done ) => {
        expect(() => { tasks.execute( env.grunt, undefined, { dryrun: true, config: `${ cfgdir }/rollup.test.0.config.js` })
                            .then((  value ) => { done( )})
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameters 'grunt' and 'obj' { config: } and resolve", ( done ) => {
        const errmsg  = "Could not resolve entry module \"src/index.js\".";
        expect(() => { tasks.execute( env.grunt, undefined, { config: `${ cfgdir }/rollup.test.0.config.js` })
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error.message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameters 'grunt' and 'obj' { config: } and resolve", ( done ) => {
        expect(() => { tasks.execute( env.grunt, undefined, { config: `${ cfgdir }/rollup.test.1.config.js` })
                            .then((  value ) => { done( )})
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
  });

  describe( "Testing the log message of function 'execute' of module 'callrollup' (#89)", () => {
    const LOGINTRO = "Will execute: rollup with config";
    const NOTBUILT = `${ LOGINTRO } (the configuration cannot be shown:`;
    const valid    = `${ cfgdir }/rollup.test.1.config.js`;
    const cyclic   = `${ cfgdir }/rollup.test.2.config.js`;

    // grunt stub: records the messages of grunt.log.ok and grunt.verbose.ok, '--verbose' as given
    function gruntstub( verbose ) {
      const logged = { ok: [ ], verbose: [ ]};
      return {
        logged,
        option:  ( name ) => (( name === "verbose" ) ? verbose : undefined ),
        log:     { ok: ( msg ) => { logged.ok.push( msg ); }, error: () => { }},
        verbose: { ok: ( msg ) => { logged.verbose.push( msg ); }}
      };
    }

    it( "should log nothing without 'dryrun' and '--verbose'", async () => {
        const grunt = gruntstub( false );
        await tasks.execute( grunt, undefined, { config: valid });
        expect( grunt.logged ).to.eql({ ok: [ ], verbose: [ ]});
    });
    it( "should log the configuration with '--verbose'", async () => {
        const grunt = gruntstub( true );
        await tasks.execute( grunt, undefined, { config: valid });
        expect( grunt.logged.ok      ).to.eql([ ]);
        expect( grunt.logged.verbose ).to.have.length( 1 );
        expect( grunt.logged.verbose[ 0 ].startsWith( `${ LOGINTRO } {` )).to.be( true );
    });
    it( "should log the configuration with 'dryrun'", async () => {
        const grunt = gruntstub( false );
        const obj   = { config: valid, dryrun: true };
        expect( await tasks.execute( grunt, undefined, obj )).to.be( obj );
        expect( grunt.logged.ok      ).to.have.length( 1 );
        expect( grunt.logged.ok[ 0 ].startsWith( `${ LOGINTRO } {` )).to.be( true );
        expect( grunt.logged.verbose ).to.eql([ ]);
    });
    it( "should run Rollup for a configuration that cannot be shown, without 'dryrun' and '--verbose'", async () => {
        const grunt = gruntstub( false );
        const value = await tasks.execute( grunt, undefined, { config: cyclic });
        expect( value.rollup ).to.be.a( "function" );
        expect( grunt.logged ).to.eql({ ok: [ ], verbose: [ ]});
    });
    it( "should log that the configuration cannot be shown and run Rollup, with '--verbose'", async () => {
        const grunt = gruntstub( true );
        const value = await tasks.execute( grunt, undefined, { config: cyclic });
        expect( value.rollup ).to.be.a( "function" );
        expect( grunt.logged.verbose ).to.have.length( 1 );
        expect( grunt.logged.verbose[ 0 ].startsWith( NOTBUILT )).to.be( true );
        expect( grunt.logged.verbose[ 0 ] ).to.contain( "circular structure" );
    });
    it( "should log that the configuration cannot be shown and succeed, with 'dryrun'", async () => {
        const grunt = gruntstub( false );
        const obj   = { config: cyclic, dryrun: true };
        expect( await tasks.execute( grunt, undefined, obj )).to.be( obj );
        expect( grunt.logged.ok ).to.have.length( 1 );
        expect( grunt.logged.ok[ 0 ].startsWith( NOTBUILT )).to.be( true );
    });
  });

  describe( "Testing that function 'execute' of module 'callrollup' closes every bundle (#95)", () => {
    const config = `${ cfgdir }/rollup.test.3.config.js`;

    // resets the state of the recording plugin in rollup.test.3.config.js
    function record( fail = { }) {
      globalThis.callrollup95 = { calls: [ ], fail };
      return globalThis.callrollup95.calls;
    }

    // runs 'execute' and returns the error it rejects with
    async function rejection( obj ) {
      try   { await tasks.execute( env.grunt, undefined, obj ); }
      catch ( error ) { return error; }
      throw new Error( "Should be rejected!" );
    }

    after(() => { delete globalThis.callrollup95; });

    it( "should close each bundle once, after all of its outputs are written", async () => {
        const calls = record();
        await tasks.execute( env.grunt, undefined, { config });
        expect( calls ).to.have.length( 5 );
        expect( calls.filter(( call ) => ( call === "close:a" ))).to.have.length( 1 );
        expect( calls.filter(( call ) => ( call === "close:b" ))).to.have.length( 1 );
        expect( calls.indexOf( "close:a" )).to.be.greaterThan( calls.indexOf( "write:a:cjs" ));
        expect( calls.indexOf( "close:a" )).to.be.greaterThan( calls.indexOf( "write:a:es"  ));
        expect( calls.indexOf( "close:b" )).to.be.greaterThan( calls.indexOf( "write:b:cjs" ));
        expect( calls.indexOf( "write:b:cjs" )).to.be.greaterThan( calls.indexOf( "close:a" ));
    });
    it( "should close the bundle after the other outputs are written and reject with the error if writing fails", async () => {
        const calls = record({ write: "cjs" });
        const error = await rejection({ config });
        expect( error ).to.be.an( Error );
        expect( error.message ).to.contain( "write failed: a:cjs" );
        expect( calls ).to.eql([ "write:a:es", "close:a" ]);
    });
    it( "should reject with Rollup's error and not close a bundle if building fails", async () => {
        const calls = record({ build: "a" });
        const error = await rejection({ config });
        expect( error ).to.be.an( Error );
        expect( error.message ).to.contain( "build failed: a" );
        // Rollup calls closeBundle itself after a failed build
        expect( calls ).to.eql([ "close:a" ]);
    });
    it( "should reject with an error that names closing and has Rollup's error as cause if closing fails", async () => {
        const calls = record({ close: "a" });
        const error = await rejection({ config });
        expect( error ).to.be.an( Error );
        expect( error.message ).to.be( "Rollup could not close the bundle" );
        expect( error.cause   ).to.be.an( Error );
        expect( error.cause.message ).to.contain( "close failed: a" );
        expect( calls ).to.eql([ "write:a:cjs", "write:a:es", "close:a" ]);
    });
    // Rollup 5 drops the error of closeBundle after a failed write; Rollup 4
    // reports it (see the tests of 'writeAndClose')
    it( "should reject with the write error if writing and closing fail", async () => {
        const calls = record({ write: "cjs", close: "a" });
        const error = await rejection({ config });
        expect( error ).to.be.an( Error );
        expect( error.message ).to.contain( "write failed: a:cjs" );
        expect( calls ).to.eql([ "write:a:es", "close:a" ]);
    });
    it( "should neither build nor close a bundle with 'dryrun'", async () => {
        const calls = record();
        const obj   = { config, dryrun: true };
        expect( await tasks.execute( env.grunt, undefined, obj )).to.be( obj );
        expect( calls ).to.eql([ ]);
    });
  });

  describe( "Testing function 'writeAndClose' of module 'callrollup' (#95)", () => {
    const writeError = new Error( "write failed" );
    const closeError = new Error( "close failed" );

    // bundle stub: 'write' fails for the formats in 'failing', 'close' fails if
    // 'closeFails'; records the calls in their order
    function bundlestub( failing = [ ], closeFails = false ) {
      const calls = [ ];
      return {
        calls,
        write: async ( output ) => {
          calls.push( `write:${ output.format }` );
          if ( failing.includes( output.format )) { throw writeError; }
        },
        close: async () => {
          calls.push( "close" );
          if ( closeFails ) { throw closeError; }
        }
      };
    }

    // runs 'writeAndClose' and returns the error it rejects with
    async function rejection( bundle, outputs ) {
      try   { await tasks.writeAndClose( bundle, outputs ); }
      catch ( error ) { return error; }
      throw new Error( "Should be rejected!" );
    }

    const outputs = [{ format: "cjs" }, { format: "es" }];

    [ undefined, null ].forEach(( value ) => {
      it( `should reject with a TypeError if 'bundle' is ${ value }`, async () => {
          expect( await rejection( value, outputs )).to.be.a( TypeError );
      });
      it( `should reject with a TypeError if 'outputs' is ${ value }`, async () => {
          expect( await rejection( bundlestub(), value )).to.be.a( TypeError );
      });
    });
    it( "should write every output, then close the bundle", async () => {
        const bundle = bundlestub();
        await tasks.writeAndClose( bundle, outputs );
        expect( bundle.calls ).to.eql([ "write:cjs", "write:es", "close" ]);
    });
    it( "should close the bundle and reject with the write error if writing fails", async () => {
        const bundle = bundlestub([ "cjs" ]);
        expect( await rejection( bundle, outputs )).to.be( writeError );
        expect( bundle.calls ).to.eql([ "write:cjs", "write:es", "close" ]);
    });
    it( "should reject with an error that names closing and has the error of 'close' as cause if closing fails", async () => {
        const error = await rejection( bundlestub([ ], true ), outputs );
        expect( error ).to.be.an( Error );
        expect( error.message ).to.be( "Rollup could not close the bundle" );
        expect( error.cause   ).to.be( closeError );
    });
    it( "should reject with an error that names both and has the write error as cause if writing and closing fail", async () => {
        const error = await rejection( bundlestub([ "cjs", "es" ], true ), outputs );
        expect( error ).to.be.an( Error );
        expect( error.message ).to.be( "Rollup could not close the bundle after writing it failed: close failed" );
        expect( error.cause   ).to.be( writeError );
    });
  });

  describe( "Testing function 'runTask' of module 'callrollup'", () => {
    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "callrollup.js - Function 'toArgs': missing parameter 'grunt'.";
        expect(() => { tasks.runTask()
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable without parameter 'grunt' {grunt} but get rejected", ( done ) => {
        const errmsg = "callrollup.js - Function 'toArgs': missing parameter 'task'.";
        expect(() => { tasks.runTask( env.grunt )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message === errmsg ).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
    it( "should be callable with parameters 'grunt' {grunt} and 'task' {task} but get rejected", ( done ) => {
        const errmsg = "Cannot find module";
        expect(() => { tasks.runTask( env.grunt, env.task )
                            .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                  ( error ) => {
                                    // console.log( error.message );
                                    expect( error ).to.be.an( Error );
                                    expect( error.message.startsWith( errmsg )).to.be.ok();
                                    done();
                             })
                            .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.error( error )} */);
    });
  });

  describe( "Testing function 'createTaskFunction' of module 'callrollup'", () => {

    // grunt stub: records every call of grunt.log.error
    function gruntstub() {
      const errors = [ ];
      return { errors, log: { error: ( error ) => { errors.push( error ); }}};
    }

    // task stub: records the calls of task.async() and of the done callback
    function taskstub() {
      const calls = { async: 0, done: [ ]};
      let   ondone;
      const finished = new Promise(( resolve ) => { ondone = resolve; });
      const task = {
        async: () => {
          calls.async++;
          return ( ...args ) => { calls.done.push( args ); ondone( args ); };
        }
      };
      return { calls, finished, task };
    }

    // run stub: returns a promise the test settles itself
    function deferredrun() {
      const deferred = { calls: [ ]};
      deferred.promise = new Promise(( resolve, reject ) => {
        deferred.resolve = resolve;
        deferred.reject  = reject;
      });
      deferred.run = ( grunt, task ) => { deferred.calls.push({ grunt, task }); return deferred.promise; };
      return deferred;
    }

    // replaces 'runTask' of the tasks module while 'fn' runs
    async function withRunTask( runTask, fn ) {
      const original = tasks.runTask;
      tasks.runTask = runTask;
      try     { return await fn(); }
      finally { tasks.runTask = original; }
    }

    // lets pending promise callbacks run
    const tick = () => new Promise(( resolve ) => { setImmediate( resolve ); });

    it( "Function 'createTaskFunction' should exist", () => {
        expect( tasks.createTaskFunction ).not.to.be( undefined  );
        expect( tasks.createTaskFunction ).not.to.be( null       );
        expect( tasks.createTaskFunction ).to.be.a(   "function" );
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should throw TypeError if 'grunt' is ${ value }`, () => {
          expect(() => { tasks.createTaskFunction( value ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
            expect( error.message ).to.be( "createTaskFunction: missing parameter 'grunt'" );
          });
      });
      it( `should use 'runTask' if 'run' is ${ value }`, async () => {
          const calls = [ ];
          const grunt = gruntstub();
          const t     = taskstub();
          await withRunTask(( g, task ) => { calls.push({ grunt: g, task }); return Promise.resolve(); },
                            () => {
                              tasks.createTaskFunction( grunt, value ).call( t.task );
                              return t.finished;
                            });
          expect( calls.length     ).to.be( 1      );
          expect( calls[ 0 ].grunt ).to.be( grunt  );
          expect( calls[ 0 ].task  ).to.be( t.task );
      });
    });
    it( "should return a function", () => {
        expect( tasks.createTaskFunction( gruntstub(), deferredrun().run )).to.be.a( "function" );
    });
    it( "should call 'task.async()' when the task runs", () => {
        const t = taskstub();
        tasks.createTaskFunction( gruntstub(), deferredrun().run ).call( t.task );
        expect( t.calls.async ).to.be( 1 );
    });
    it( "should pass 'grunt' and the task to 'run'", async () => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        tasks.createTaskFunction( grunt, deferred.run ).call( t.task );
        await tick();
        expect( deferred.calls.length     ).to.be( 1      );
        expect( deferred.calls[ 0 ].grunt ).to.be( grunt  );
        expect( deferred.calls[ 0 ].task  ).to.be( t.task );
    });
    it( "should not finish the task before 'run' has settled", async () => {
        const deferred = deferredrun();
        const t        = taskstub();
        tasks.createTaskFunction( gruntstub(), deferred.run ).call( t.task );
        await tick();
        expect( t.calls.done.length ).to.be( 0 );
        deferred.resolve();
        await t.finished;
        expect( t.calls.done.length ).to.be( 1 );
    });
    it( "should call 'done()' without arguments if 'run' resolves", async () => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        tasks.createTaskFunction( grunt, deferred.run ).call( t.task );
        deferred.resolve( "some result" );
        expect( await t.finished ).to.eql( [ ] );
        expect( grunt.errors     ).to.eql( [ ] );
    });
    it( "should log the error and call 'done( false )' if 'run' rejects", async () => {
        const grunt    = gruntstub();
        const deferred = deferredrun();
        const t        = taskstub();
        const error    = new Error( "run failed" );
        tasks.createTaskFunction( grunt, deferred.run ).call( t.task );
        deferred.reject( error );
        expect( await t.finished ).to.eql( [ false ] );
        expect( grunt.errors     ).to.eql( [ error ] );
    });
    it( "should log the error and call 'done( false )' if 'run' throws", async () => {
        const grunt = gruntstub();
        const t     = taskstub();
        const error = new Error( "run failed" );
        tasks.createTaskFunction( grunt, () => { throw error; }).call( t.task );
        expect( await t.finished ).to.eql( [ false ] );
        expect( grunt.errors     ).to.eql( [ error ] );
    });
    it( "should register a task function created by 'createTaskFunction'", async () => {
        let   callArgs;
        const grunt = gruntstub();
        grunt.registerMultiTask = ( ...args ) => { callArgs = args; };
        tasks.registerMultiTask( grunt );
        expect( callArgs[ 2 ]).to.be.a( "function" );
        const t = taskstub();
        callArgs[ 2 ].call( t.task );
        expect( t.calls.async ).to.be( 1 );
        // the stubs provide neither grunt API nor task options, so the real 'runTask' fails
        expect( await t.finished ).to.eql( [ false ] );
    });
  });

  describe( "Testing function 'registerMultiTask' of module 'callrollup'", () => {
    const errmsg = "Cannot read properties of undefined (reading 'registerMultiTask')";
    it( "should not be callable without parameters", () => {
        expect(() => { tasks.registerMultiTask(); }).to.throwException(( error ) => {
          // console.log( error );
          expect( error ).to.be.an( Error );
          expect( error.message ).to.be( errmsg );
        });
    });
    it( "should be callable with parameter 'grunt' {grunt}", () => {
        expect(() => { tasks.registerMultiTask( env.grunt ); }).not.to.throwException();
    });
  });
});
