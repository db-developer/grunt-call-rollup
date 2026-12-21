// a valid configuration whose plugin refers to itself: JSON.stringify fails
// on it, Rollup does not (#89)
const plugin = { name: "cyclic" };
plugin.self  = plugin;

module.exports = {
  input:   'src/test/tmp/index.js',
  plugins: [ plugin ],
  output: {
    dir: 'src/test/tmp/output',
    format: 'cjs'
  }
};
