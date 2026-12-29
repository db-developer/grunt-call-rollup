/**
 *  src/test/package/90.01.package.spec.js: grunt-call-rollup
 *
 *  Test of the packed plugin: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz twice into an empty project below
 *  src/test/tmp/package/: with the current ("current") and with the lowest
 *  supported ("lowest") versions of the peer dependencies grunt and rollup.
 *  This test runs the plugin there through Grunt. It does not run with
 *  'grunt test'.
 *
 *//*
 *  Issues:
 *  - #74 ci: build and publish the package in separate jobs
 *  - #75 ci: test the packed plugin and the lowest supported Grunt version
 *  - #89 feat!: validate the task options
 *  - #95 fix: the task never calls bundle.close(), so closeBundle hooks do not run
 *  - #117 docs: the README does not say how DRYRUN affects environments that set it, and the versioning rule does not cover environment variables
 *  - #126 docs: a test file header quotes a former issue title
 *  - #142 docs: README examples of config and override do not work, and no test runs them
 *  - #201 test: compare the code examples of the README with their tested copies
 *
 *  © 2024 - 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs                         = require( "node:fs"            );
const path                       = require( "node:path"          );
const { spawnSync }              = require( "node:child_process" );
const expect                     = require( "expect.js"          );
const { name, peerDependencies } = require( "../../../package.json" );

/**
 *  The directory of the empty projects, one per stage.
 *
 *  @type {string}
 */
const PACKAGEDIR  = path.resolve( __dirname, "../tmp/package" );

/**
 *  The files of the empty project: Gruntfile, Rollup configurations, input.
 *
 *  @type {string}
 */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/**
 *  Reads the version of a package below a node_modules directory. The
 *  package.json is read as a file: not every package exports it (rollup
 *  4.0.0 does not).
 *
 *  @param  {string} modules the node_modules directory
 *  @param  {string} peer    the name of the package
 *  @returns {string} the version of the package
 */
function versionOf( modules, peer ) {
  return JSON.parse( fs.readFileSync( path.join( modules, peer, "package.json" ), "utf8" )).version;
}

/**
 *  The expected version of a peer dependency per stage, as the task
 *  configuration call_npm installs it.
 *
 *  @type {Object<string, function(string): string>}
 */
const STAGES = {
  current: ( peer ) => versionOf( path.resolve( __dirname, "../../../node_modules" ), peer ),
  lowest:  ( peer ) => peerDependencies[ peer ].replace( /^>=/, "" )
};

/**
 *  Runs a target of the task call_rollup in an empty project.
 *
 *  The environment variables DRYRUN and ROLLUP_DRYRUN of the test run are
 *  not passed on; the caller sets them with 'dryrun' (#89) and 'extra'
 *  (#142).
 *
 *  @param  {string} cwd      the directory of the empty project
 *  @param  {string} target   the target of call_rollup
 *  @param  {string} [dryrun] the value of DRYRUN for the run; not set if omitted
 *  @param  {Object<string, string>} [extra] further environment variables of the run
 *  @returns {{status: number, output: string}} exit code and the output
 */
function runGrunt( cwd, target, dryrun, extra = { }) {
  const env = { ...process.env };
  delete env.DRYRUN;
  delete env.ROLLUP_DRYRUN;
  if ( dryrun !== undefined ) { env.DRYRUN = dryrun; }
  Object.assign( env, extra );
  const result = spawnSync( process.execPath, [ "run.js", `call_rollup:${ target }` ],
                            { cwd, env, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

for ( const [ stage, expected ] of Object.entries( STAGES )) {
  describe( `90.01.package.spec.js - Testing the packed plugin with the ${ stage } versions`, function() {
    this.timeout( 60000 );

    const cwd    = path.join( PACKAGEDIR, stage );
    const plugin = path.join( cwd, "node_modules", name );

    before(() => { fs.cpSync( TEMPLATEDIR, cwd, { recursive: true }); });

    it( "Plugin should be installed with 'tasks/tasks.js' and 'lib/index.js'", () => {
      expect( fs.existsSync( path.join( plugin, "tasks", "tasks.js" ))).to.be( true );
      expect( fs.existsSync( path.join( plugin, "lib",   "index.js" ))).to.be( true );
    });

    for ( const peer of Object.keys( peerDependencies )) {
      it( `'${ peer }' should resolve inside the empty project, in version ${ expected( peer ) }`, () => {
        const file = require.resolve( peer, { paths: [ plugin ]});
        expect( file.startsWith( path.join( cwd, "node_modules", peer ) + path.sep )).to.be( true );
        expect( versionOf( path.join( cwd, "node_modules" ), peer )).to.be( expected( peer ));
      });
    }

    // runs before target 'valid', which writes 'output/' (#89)
    it( "Target 'valid' with DRYRUN=true should succeed without writing its output directory", () => {
      const result = runGrunt( cwd, "valid", "true" );
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( path.join( cwd, "output" ))).to.be( false );
    });

    it( "Target 'valid' should bundle the input into 'output/index.js'", () => {
      const result = runGrunt( cwd, "valid" );
      expect( result.status ).to.be( 0 );
      const bundle = fs.readFileSync( path.join( cwd, "output", "index.js" ), "utf8" );
      expect( bundle ).to.contain( "bundled by the packed grunt-call-rollup" );
    });

    // the README example 'DRYRUN= grunt call_rollup': an environment that sets
    // DRYRUN for another tool empties it for the Grunt run; the bundle of
    // target 'valid' is removed first, so that writing it shows that Rollup ran (#117)
    it( "Target 'valid' with DRYRUN=\"\" should bundle the input into 'output/index.js'", () => {
      const file = path.join( cwd, "output", "index.js" );
      fs.rmSync( file );
      const result = runGrunt( cwd, "valid", "" );
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( file )).to.be( true );
    });

    it( "Target 'dryrun' should succeed without writing its output directory", () => {
      const result = runGrunt( cwd, "dryrun" );
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( path.join( cwd, "dryrun" ))).to.be( false );
    });

    it( "Target 'plugins' should write both outputs and run the closeBundle hook of its plugin", () => {
      const result = runGrunt( cwd, "plugins" );
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( path.join( cwd, "plugins", "cjs", "index.js" ))).to.be( true );
      expect( fs.existsSync( path.join( cwd, "plugins", "es",  "index.js" ))).to.be( true );
      expect( fs.readFileSync( path.join( cwd, "plugins", "closed.txt" ), "utf8" )).to.be( "cjs,es" );
    });

    // the README examples: the task-level option 'config' and the targets
    // 'always', 'dryrunfalse', 'treeshake', 'dotted' and 'envdryrun' (#142);
    // they write 'readme/readme.js'
    it( "Target 'always' with DRYRUN=true should bundle the task-level 'config' as ES module into 'readme/readme.js'", () => {
      const result = runGrunt( cwd, "always", "true" );
      expect( result.status ).to.be( 0 );
      const bundle = fs.readFileSync( path.join( cwd, "readme", "readme.js" ), "utf8" );
      expect( bundle ).to.contain( "bundled by the README example" );
      expect( bundle ).not.to.contain( "'use strict'" );   // only format cjs writes it
      expect( bundle ).not.to.contain( "kept without tree-shaking" );
    });

    // the README example 'always: { options: { dryrun: false }}' (#201)
    it( "Target 'dryrunfalse' with DRYRUN=true should bundle in the format of the configuration", () => {
      const file = path.join( cwd, "readme", "readme.js" );
      fs.rmSync( file );
      const result = runGrunt( cwd, "dryrunfalse", "true" );
      expect( result.status ).to.be( 0 );
      expect( fs.readFileSync( file, "utf8" )).to.contain( "'use strict'" );
    });

    it( "Target 'treeshake' should bundle without tree-shaking, in the format of the configuration", () => {
      const file = path.join( cwd, "readme", "readme.js" );
      fs.rmSync( file );
      const result = runGrunt( cwd, "treeshake" );
      expect( result.status ).to.be( 0 );
      const bundle = fs.readFileSync( file, "utf8" );
      expect( bundle ).to.contain( "kept without tree-shaking" );
      expect( bundle ).to.contain( "'use strict'" );
    });

    it( "Target 'dotted' should warn about the key 'output.format' and bundle in the format of the configuration", () => {
      const file = path.join( cwd, "readme", "readme.js" );
      fs.rmSync( file );
      const result = runGrunt( cwd, "dotted" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( "Unknown CLI flags: output.format" );
      expect( fs.readFileSync( file, "utf8" )).to.contain( "'use strict'" );
    });

    it( "Target 'envdryrun' with ROLLUP_DRYRUN=true should succeed without writing 'readme/readme.js'", () => {
      const file = path.join( cwd, "readme", "readme.js" );
      fs.rmSync( file );
      const result = runGrunt( cwd, "envdryrun", undefined, { ROLLUP_DRYRUN: "true" });
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( file )).to.be( false );
    });

    it( "Target 'envdryrun' without ROLLUP_DRYRUN should bundle into 'readme/readme.js'", () => {
      const result = runGrunt( cwd, "envdryrun" );
      expect( result.status ).to.be( 0 );
      expect( fs.existsSync( path.join( cwd, "readme", "readme.js" ))).to.be( true );
    });

    // the targets that must fail check the message as well: a task can also
    // fail for a reason that nobody expected
    it( "Target 'json' should fail with the error that Rollup reports for a JSON configuration", () => {
      const result = runGrunt( cwd, "json" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "needs an import attribute" );
      expect( fs.existsSync( path.join( cwd, "json" ))).to.be( false );
    });

    it( "Target 'invalid' (task-level option 'config' reset with null) should fail with the reason", () => {
      const result = runGrunt( cwd, "invalid" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Invalid value for option 'config': expected a non-empty string, got null" );
    });

    it( "Target 'missing' should fail with the message of Grunt", () => {
      const result = runGrunt( cwd, "missing" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Required config property \"call_rollup.missing\" missing" );
    });
  });
}
