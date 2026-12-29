# AGENTS.md

This file contains only what is specific to this project. It extends the base
rules for projects in the `AGENTS.md` of the developer's workspace, which
apply to all Grunt projects; topics are matched by the name of their heading.

- **Working for the project owner:** if the base rules are not in your
  context, stop and say so before you change anything.
- **Contributing from outside:** you do not need the base rules. This file and
  [docs/contributing.md](docs/contributing.md) are sufficient.

## Project

`grunt-call-rollup` is a Grunt plugin written in CommonJS JavaScript. It
provides the multi-task `call_rollup`, which runs the Rollup bundler
through its JavaScript API. Its options are `config` (path to a Rollup
configuration file, required), `override` (passed to Rollup's
`loadConfigFile` as command-line options) and `dryrun` (only logs the
loaded configuration; also switched on by the environment variable
`DRYRUN`). Their values and errors are described in the README section
[Options](README.md#options); `src/lib/options/callrollup.js` checks them
before the task does any work. The task loads the configuration with
`rollup/loadConfigFile`, then calls `rollup.rollup()` for every
configuration, writes every output and closes the bundle, so that the
`closeBundle` hooks of the plugins run.

- It is published to npm as `grunt-call-rollup`. Consuming projects load it
  with `grunt.loadNpmTasks()`.
- Sources live in `src/`:
  - `src/tasks/tasks.js`: the Grunt entry point. It delegates to `src/lib/`.
  - `src/lib/`: the internal implementation (task registration, options,
    loading the configuration and running Rollup).
- Tests live in `src/test/lib/`. Templates live in `src/test/templates/`
  (Rollup test configurations and an input file).
- `.config/grunt/call_rollup.js` is a test configuration: the test helper
  `src/test/lib/00.00.constants.js` registers its own `call_rollup` task
  and runs it with this configuration to get a real Grunt task object. The
  `config` path in it is a placeholder. Do not change it.
- Rollup bundles `src/lib/index.js` into `build/lib/index.js` (CommonJS,
  not minified, no source map; `fs`, `path` and `node:util` stay external:
  a new Node.js built-in in `src/lib/` needs an entry under `external` in
  `.config/grunt/rollup.js`).
  `src/tasks/*.js` is copied into `build/tasks/`; `AI.md`, `CHANGELOG.md`,
  `LICENSE` and `README.md` are copied into `build/`, which also gets a
  `build/package.json` without `devDependencies` and `scripts`; it keeps
  `peerDependencies`. The copy step copies only what `files` in
  `package.json` lists (a test checks it).
- There are no runtime dependencies: the consuming project provides
  `rollup` (and the Rollup plugins its configuration uses). `grunt`
  (`>=1.3.0`) and `rollup` (`>=4.0.0`) are peer dependencies, open upwards,
  and also devDependencies.
- The root folder of this repository is an Obsidian vault (see
  [docs/obsidian.md](docs/obsidian.md)). Move and rename its notes through
  Obsidian, so that links stay intact.

## Commands

Node.js 24 or later is required.

- `npx grunt test`: `check_outdated`, ESLint, `clean:test` (removes
  `src/test/tmp/`), `mkdir` (`build/`, `dist/`, `src/test/tmp/`),
  `copy:test`, then `nyc_mocha:test_and_coverage` on
  `src/test/lib/**/*.spec.js`; the thresholds apply per file. It is the one
  test run, with lint and coverage (see `docs/grunt.md`, "One test run with
  lint and coverage").
- `npx grunt build`: ESLint, cleans `build/`, copies, writes
  `build/package.json`, Rollup.
- `npx grunt docs`: ESLint, then jsdoc2md from `src/lib/` to `docs/api.md/`
  and `docs/api.index.md`.
- `npx grunt dist`: `clean:dist` removes `dist/*.tgz`, then `call_npm:pack`
  runs `npm pack ./build --pack-destination ./dist`. Run `build` first: it
  creates `dist/`, which `npm pack` does not create.
- `npx grunt test_package`: runs `dist`, installs the `.tgz` with the
  current and with the lowest supported `grunt` and `rollup` into
  `src/test/tmp/package/current/` and `.../lowest/`, and runs the tests in
  `src/test/package/` there (see `docs/grunt.md`, "Testing"). Run `build`
  first. It needs network access. Run it locally only to find the cause of a
  failure in the CI, or if a change concerns Windows in particular. The CI
  runs it before every merge of a change that can affect it, and the release
  workflow always runs it.

## Testing Guidelines

- Some tests of `readConfig` and `execute` run Rollup for real with the
  configurations in `src/test/tmp/`; their output goes to
  `src/test/tmp/output/`.
- The log line "missing dependency 'hurz'" is expected output of a test for
  `getPackage`.

## Knowledge Expansion & Persistent Memory

- The task uses Rollup's JavaScript API (`rollup.rollup()`,
  `bundle.write()`, `rollup/loadConfigFile`). Check names and signatures in
  the installed package (`node_modules/rollup/`) and in the official
  documentation (`https://rollupjs.org/javascript-api/`).

## Security & Guardrails

The first three rules repeat base rules on purpose: they apply even if the
base rules are missing.

- Never hardcode, print or log secrets (credentials, API keys, tokens,
  `.env` contents).
- Never run destructive commands (recursive or forced deletes, formatting or
  disk commands), `git push --force`, `git reset --hard` or `git clean`.
- Never commit to `main` or `master`.
- The plugin has no runtime dependencies (`rollup` comes from the consuming
  project); report vulnerabilities only if one is added.
