// two configurations with a plugin that records its hooks in
// globalThis.callrollup95 and fails where the test asks for it (#95):
//   calls: the recorded hooks, e.g. "write:a:es", "close:a"
//   fail:  { build, write, close }: the name of the configuration whose
//          buildStart or closeBundle throws; for write, the format of the
//          output whose writeBundle throws (configuration "a" only)
// The output 'es' is written with a delay, so a write that fails first
// does not end the other one.
function state() {
  globalThis.callrollup95 ??= { calls: [ ], fail: { }};
  return globalThis.callrollup95;
}

function recorder( name ) {
  return {
    name: `recorder-${ name }`,
    buildStart() {
      if ( state().fail.build === name ) { throw new Error( `build failed: ${ name }` ); }
    },
    async writeBundle( options ) {
      if (( name === "a" ) && ( state().fail.write === options.format )) {
        throw new Error( `write failed: ${ name }:${ options.format }` );
      }
      if ( options.format === "es" ) { await new Promise(( resolve ) => { setTimeout( resolve, 20 ); }); }
      state().calls.push( `write:${ name }:${ options.format }` );
    },
    closeBundle() {
      state().calls.push( `close:${ name }` );
      if ( state().fail.close === name ) { throw new Error( `close failed: ${ name }` ); }
    }
  };
}

module.exports = [{
  input:   'src/test/tmp/index.js',
  plugins: [ recorder( "a" ) ],
  output:  [
    { dir: 'src/test/tmp/output/close/a/cjs', format: 'cjs' },
    { dir: 'src/test/tmp/output/close/a/es',  format: 'es'  }
  ]
},{
  input:   'src/test/tmp/index.js',
  plugins: [ recorder( "b" ) ],
  output:  { dir: 'src/test/tmp/output/close/b', format: 'cjs' }
}];
