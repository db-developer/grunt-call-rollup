# Changelog

[\[BOTTOM\]](#001---2024-08-26) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

All notable changes to this project will be documented in this file.

## [Unreleased] - \<date\>

### Added

- `docs/obsidian.md` explains the Obsidian vault and its plugins; the
  plugin folders carry their license texts (#39)

### Changed

- No changes yet

### Fixed

- No fixes yet

## [2.0.1] - \<date\>

### Changed

- Updated the devDependency `grunt-jsonfile` to 2 (#31)
- Updated the devDependency `grunt-jsdoc2md` to ^2.1.1 and regenerated the API
  documentation: every page ends with a markdownlint directive and has LF
  line endings (#33)
- Updated the devDependencies `grunt-call-npm` to ^2.0.1,
  `grunt-check-outdated` to ^2.1.1 and `grunt-nyc-mocha` to ^2.0.2 (#35)
- Updated the devDependency `@babel/core` to ^8.1.7 (#37)
- Removed the Grunt task `deploy`, which copied the tgz to a directory
  outside the repository; `all` now runs `test`, `docs`, `build` and
  `dist` (#44)
- Updated the devDependencies `@babel/core` to ^8.1.8,
  `@rollup/plugin-commonjs` to ^29.1.2, `grunt-jsdoc2md` to ^3.0.0 and
  `rollup` to ^5.0.1; the generated API documentation is unchanged (#51)

## [2.0.0] - 2026-12-10

### Added

- Added AI.md to document the use of AI in the development of this project.
- Added links to AI.md, CHANGELOG.md and LICENSE.md for better navigation and documentation.

### Changed

- Updated package.json to reflect the latest version and dependencies.
- Moved the configuration folder from `.conf/` to `.config/`
- Removed the Travis CI configuration (`.travis.yml`)
- `README.md`, `CHANGELOG.md`, `LICENSE` and `AI.md` follow the templates of
  the documentation conventions (order of title, badges and navigation;
  complete navigation lines)
- Removed the dependencies badge: its data source, Libraries.io, was shut
  down (#6)
- `AI.md` describes the CommonJS code base instead of TypeScript
- Removed the unused JSHint configuration (`.jshintrc`)
- **Breaking:** requires Node.js 24 or later (`engines.node` is now `>=24`)
- Updated all devDependencies to their latest versions, among them
  `@babel/core` 8, `grunt-eslint` 27 (ESLint 10), `grunt-nyc-mocha` 2 and
  `mocha` 12
- Added `@eslint/js` and `globals` as devDependencies (required by the ESLint
  configuration since ESLint 10)
- The CI and release workflows run on Node.js 24 with current actions and
  `npx grunt`, as in grunt-nyc-mocha. The release workflow checks that the
  version matches the release tag and is not yet on npm, packs `build/` with
  `grunt dist` and publishes that `.tgz`; it no longer runs the default task
  with `deploy`
- Moved the GitLab CI configuration from `.gitlab-ci.yml` to
  `.gitlab/workflows/ci.yml` and set its image to `node:24-alpine`
- The task function is created by `createTaskFunction` and covered by tests;
  it is no longer excluded from coverage (#8)
- Updated `grunt-jsdoc2md` to 2.0.0 and regenerated the API documentation
  with it; version 1.x wrote no files, so `docs/` was out of date (#12)
- Sorted the main navigation lines in `README.md`, `CHANGELOG.md` and
  `AI.md` alphabetically, `[API]` included (#14)
- ESLint lints the whole code base (`Gruntfile.js`, `.config/`, `src/`), not
  only `src/lib/`, with separate config sections for production code
  (`src/lib/`, `src/tasks/`; Node.js globals only), tests (mocha globals) and
  tool configuration; `ignores` is a global ignore now. Fixed the findings: an
  octal literal in `.config/grunt/mkdir.js`, unused bindings in the tests (#2)
- Removed the unused devDependency `grunt-move`; `grunt dist` packs with
  `call_npm:pack` directly into `dist/` (#18)
- Moved the tests from `src/test/any/` to `src/test/lib/` and the test
  templates from `src/test/template/` to `src/test/templates/`, as in the
  other grunt plugins; added `AGENTS.md`, adapted to this plugin (#5)
- `grunt test` runs `check_outdated` first, as in grunt-nyc-mocha; updated
  the outdated devDependencies `@rollup/plugin-commonjs` 29.1.1,
  `grunt-call-npm` 2, `grunt-check-outdated` 2 and `grunt-jsdoc2md` 2.0.1
  (#21)
- `README.md` documents the requirements (Node.js, Grunt, Rollup) and the
  versioning: the public interface and how changes are classified (#24)

### Fixed

- The ESLint target names `Gruntfile.js` instead of `gruntfile.js`, so the
  Gruntfile is linted on case-sensitive file systems (#1)
- `grunt dist` failed with `Task "undefined:pack" not found`: `CALL_NPM` was
  missing in `.config/strings.js`
- `grunt coverage` copies the test templates into `src/test/tmp/` before
  running the tests, as `grunt test` does; without them six tests failed and
  the coverage of `tasks/callrollup.js` stayed below 100 % (#7)
- ESLint parses the CommonJS sources as `commonjs` instead of `module`:
  `ecmaVersion` and `sourceType` moved from `parserOptions` to
  `languageOptions`, where ESLint's flat config reads them (#3)
- The usage example in `README.md` sets `dryrun` and `override` in the
  `options` of the target; directly in the target the task ignored them, so
  the example ran Rollup instead of a dry run (#26)
- The package contains `CHANGELOG.md`, `AI.md` and `AGENTS.md`, which the
  navigation lines of the README link to; `files` in `package.json` did not
  list them (#29)

## [1.0.0] - 2026-01-20

### Changed

- Complete overhaul of the `grunt-call-rollup` plugin
- Rewrote all core modules (`lib/constants.js`, `lib/index.js`, `lib/options/*`, `lib/tasks/*`)
- Converted all asynchronous code to use `async/await` consistently
- Replaced Promise chains in `toArgs`, `getPackage`, `readConfig`, `execute`, and `runTask`
- Introduced `structuredClone` in `toArgs` to safely clone optional task options
- Standardized JSDoc comments for all modules and functions
- Headers unified across all source files
- Updated tests to match new async structure; 100% coverage maintained
- Improved documentation links and references for jsdoc2md generation

## [0.0.2] - 2024-08-26

- Fixed rollup plugin commonjs properties

## [0.0.1] - 2024-08-26

Initial version

[\[TOP\]](#changelog) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->
