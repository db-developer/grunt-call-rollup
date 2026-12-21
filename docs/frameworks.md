# Frameworks

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

This page lists the frameworks and tools that `grunt-call-rollup` uses.
Grunt (`>=1.3.0`) and Rollup (`>=4.0.0`) are peer dependencies: the
project that loads the plugin with `grunt.loadNpmTasks()` provides them,
and this repository also lists them as devDependencies. All other tools
are devDependencies. The package has no `dependencies`.

## Runtime

### [Rollup](https://rollupjs.org/)

The task runs Rollup through its JavaScript API: it loads the
configuration file with `rollup/loadConfigFile`, then calls
`rollup.rollup()` and writes every output. The project that uses the
plugin provides Rollup, together with the Rollup plugins its
configuration uses.

## Build and test

### [Grunt](https://gruntjs.com/)

The task runner of this repository. It runs linting, tests, coverage,
build and packaging. The tasks and their order are described in
[Grunt tasks](grunt.md).

### [ESLint](https://eslint.org/)

Statically analyzes the sources and finds problems before the tests run.
This project uses the recommended rules only
(`.config/eslint/eslint.config.js`).

### [mocha](https://mochajs.org/)

The test framework. The tests in `src/test/lib/` run in a fixed order,
set by their file names.

### [expect.js](https://github.com/Automattic/expect.js)

The assertion library of the unit tests.

### [nyc](https://istanbul.js.org/)

Measures code coverage while mocha runs. The thresholds are 100 % for
lines, statements, functions and branches, per file.

### [rollup.js](https://rollupjs.org/)

Bundles the entry module `src/lib/index.js` into `build/lib/index.js`
(CommonJS, with an inline source map). Some tests also run it for real
with the configurations in `src/test/templates/`.

### [@rollup/plugin-commonjs](https://github.com/rollup/plugins/tree/master/packages/commonjs)

Lets Rollup bundle the CommonJS sources.

### [@rollup/plugin-terser](https://github.com/rollup/plugins/tree/master/packages/terser)

Minifies the bundle.

### [grunt-rollup](https://github.com/chrisprice/grunt-rollup)

Runs Rollup from Grunt (task `rollup`) with the configuration in
`.config/grunt/rollup.js`.

### [grunt-call-npm](https://github.com/db-developer/grunt-call-npm)

Packs `build/` into `dist/*.tgz` (task `call_npm`, `npx grunt dist`).

### [grunt-check-outdated](https://github.com/db-developer/grunt-check-outdated)

Fails if a dependency is outdated (task `check_outdated`). It is the first
step of `npx grunt test`, see
[Tests fail on outdated dependencies](grunt.md#tests-fail-on-outdated-dependencies).

### [grunt-jsdoc2md](https://github.com/db-developer/grunt-jsdoc2md)

Generates the API documentation in `docs/` from the JSDoc comments of
`src/lib/` (`npx grunt docs`).

### [grunt-jsonfile](https://github.com/db-developer/grunt-jsonfile)

Writes `build/package.json` without `devDependencies` and `scripts`
(task `jsonfile`).

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue on
[GitHub](https://github.com/db-developer/grunt-call-rollup/issues).

[\[TOP\]](#frameworks) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-16 09:49 -->
