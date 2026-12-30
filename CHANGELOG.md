# Changelog

[\[BOTTOM\]](#001---2024-08-26) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [3.0.4] - \<date\>

### Changed

- The examples in the README use `load-grunt-config-files` instead of
  `load-grunt-config`, which is no longer maintained (#206)
- The README, section "Usage", names `load-grunt-plugin-tasks` as the way to
  load all plugins with one call (#208)
- `README.md`, `AI.md` and `CHANGELOG.md` no longer link to `AGENTS.md`, which
  is no longer part of the repository (#218)

## [3.0.3] - 2026-12-28

### Changed

- The README, section "Versioning", classifies bug fixes that restore
  documented behavior but can make a run fail that succeeded by mistake
  before as a minor change (#177)

### Fixed

- With `--stack`, a failed task prints the stack trace of its error. The
  message of the error is now part of Grunt's warning, instead of a line of
  its own in front of `Task "..." failed` (#174)

## [3.0.2] - 2026-12-24

### Changed

- The README states that a function anywhere in the options, also under
  a key the task does not know, makes the task fail with Node.js'
  `DataCloneError` before it does any work (#144)
- The helper functions of the options and tasks modules follow the design
  decision on exported functions: the log message of the configuration
  is built by the new module `utils`, and the options module exports the
  check of the options as `resolve`. A name that starts with `_` now marks
  a module-private function or constant. The behavior of the task does
  not change (#146)

### Fixed

- The examples of the README for `config`, `override` and `dryrun` work
  as documented: the usage example loads a JavaScript configuration
  instead of a JSON file, which Rollup cannot load, and its target
  `always` sets `dryrun: false`; section "override" no longer names the
  key `"output.format"`, which has no effect. The README says that the
  path of `config` and the value of `override` reach Rollup unchanged
  (#142)

## [3.0.1] - 2026-12-23

### Changed

- The README states that functions are not supported as option values:
  a Grunt configuration is data, and Rollup gets `override` as its
  command-line options, which are strings (#112)
- The README says how `DRYRUN` affects an environment that already sets it
  for another tool: the task runs dry or fails; `DRYRUN= grunt call_rollup`
  runs Rollup. Section "Versioning" classifies reading an environment
  variable that all db-developer Grunt plugins share as minor (#117)
- The README, section "Versioning", states that a breaking change is
  announced as deprecated in a minor release before the major release that
  makes it, and that its issue carries the label `breaking` (#123)

## [3.0.0] - 2026-12-21

### Added

- The environment variable `DRYRUN` switches on a dry run when the option
  `dryrun` is not set: `"true"` or `"false"`; not set or `""` counts as not
  set. The option has priority, so `dryrun: false` runs Rollup also with
  `DRYRUN=true` (#89)

### Changed

- **Breaking:** the task checks its options before it does any work, as
  documented in the README section Options (#89):
  - `config` is required and has no default (before: `false`). Not set,
    `undefined`, `null`, `false`, `""` and every other value that is not a
    non-empty string make the task fail with
    `TypeError: Invalid value for option 'config': expected a non-empty string, got <value>`
  - `dryrun` accepts only `true` and `false`; `null` and `undefined` count
    as not set. Other values, also `"true"`, made the task run Rollup and
    now make it fail with
    `TypeError: Invalid value for option 'dryrun': expected true or false, got <value>`.
    An invalid `DRYRUN` fails with
    `TypeError: Invalid value for environment variable 'DRYRUN': expected "true" or "false", got <value>`
  - `override` is passed on to Rollup unchanged; `null` counts as not set.
    Values that are not a plain object are no longer rejected by the task:
    Rollup decides about them
  - The README describes `override` as Rollup's command-line options
- The loaded Rollup configuration is serialized for the log only with
  `dryrun` or `--verbose`. A configuration that cannot be shown (e.g. one
  with a cycle) no longer makes the task fail; the log says that it cannot
  be shown (#89)
- **Breaking:** requires Grunt 1.3.0 or later. `grunt` and `rollup` are
  declared as peer dependencies, open upwards (`>=1.3.0`, `>=4.0.0`): your
  project chooses their versions; npm installs them if they are missing.
  Newer versions, also new major versions, are allowed but not tested. On
  Node.js 24, Grunt versions before 1.3.0 report
  `nodeUtil.isError is not a function` instead of the reason, e.g. for a
  target that does not exist (#70)
- The package no longer contains `AGENTS.md`, `CODE_OF_CONDUCT.md` and
  `docs/`: they address contributors and coding agents that work on the
  repository, and the API pages document internal modules that the package
  ships only as a bundle. The links from `README.md` lead to the
  repository (#85)
- `CHANGELOG.md` follows the current template: the introduction says what
  is recorded, and `[Unreleased]` holds a placeholder for each category of
  Keep a Changelog (#47)
- `AI.md` follows the current template: it lists GitHub Copilot and Ollama
  among the AI tools and plugins used (#49)
- `package.json` names the maintainer as `author`, as a string without
  `url`; `homepage` is `https://www.slashlib.org/grunt-call-rollup`.
  `LICENSE` names only the maintainer: the package is not a fork and
  contains no code of another project (#73)
- The headers of `src/lib/options/index.js` and `src/lib/tasks/index.js`
  and their API pages no longer describe the modules as intended for
  external use; the modules in `src/lib/` are not part of the public
  interface (#76)
- `lib/index.js` is no longer minified and no longer contains an inline
  source map: the code in `node_modules` is readable, with its doc comments,
  and the file is smaller (#99)
- The internal functions `getPackage` and `toArgs` are synchronous: they
  do no asynchronous work, return their result directly and throw errors
  instead of returning a rejected Promise (#103)
- `LICENSE` names the copyright years 2024 - 2026, starting with the first
  year of the project; the API page of `lib/index.js` no longer describes
  the module as available for third-party access (#107)

### Removed

- Removed the field `engineStrict` from `package.json`; npm has ignored it
  since npm 3. `engines.node` stays at `>=24` (#72)

### Fixed

- The task closes every bundle after writing its outputs, as `rollup -c`
  does, so the `closeBundle` hooks of Rollup plugins run. The bundle is
  closed after all of its outputs have been written, also if one of them
  fails. If closing fails, the task fails with
  `Rollup could not close the bundle`; if writing failed before, the message
  is `Rollup could not close the bundle after writing it failed: <message>`.
  The error that caused it is attached as `cause` (#95)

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

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-17 21:44" } -->
