# grunt-call-rollup

Integrate Rollup builds directly into Grunt processes using the Rollup JavaScript API.

[![npm version](https://img.shields.io/npm/v/grunt-call-rollup?color=blue)](https://www.npmjs.com/package/grunt-call-rollup)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/grunt-call-rollup/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/grunt-call-rollup/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/grunt-call-rollup)

[\[BOTTOM\]](#versioning) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

## Content

- Usage (see further down this page)
  - [Requirements](#requirements)
  - [Getting started guide](#getting-started)
  - [Usage and examples](#usage)
  - [Versioning](#versioning)

- Developers
  - [Testing grunt-call-rollup](docs/grunt.md#testing)
  - [Code coverage of tests for grunt-call-rollup](docs/grunt.md#one-test-run-with-lint-and-coverage)
  - [Build grunt-call-rollup from scratch](docs/grunt.md#the-build-bundles-the-entry-module-with-rollup)
  - [NPM integration of grunt-call-rollup](docs/grunt.md#tasks)
  - [Frameworks used for testing, building, etc.](docs/frameworks.md)
  - [Design decisions and why the project deviates from common practice](docs/design-decisions.md)
  - [Roadmap: goal, planned releases, known limits and ideas](docs/roadmap.md)
  - [Obsidian vault and its plugins](docs/obsidian.md)
  - [API of package grunt-call-rollup](docs/api.index.md)

[Changelog](CHANGELOG.md)

## Requirements

- Node.js \>= 24
- Grunt \>= 1.3.0
- [Rollup](https://www.npmjs.com/package/rollup) \>= 4.0.0

Grunt and Rollup are peer dependencies: your project chooses their
versions, and npm installs them if they are missing. The lower bounds
above are the oldest versions this plugin was tested with. Newer versions,
also new major versions, are allowed but not tested; you use them at your
own risk. If a newer Rollup offers an option that this plugin does not
know, set it in your Rollup configuration file (option `config`) or pass
it with the option `override` (see [usage](#usage)): both reach Rollup
unchanged.

If Grunt reports `nodeUtil.isError is not a function`, e.g. for a target
that does not exist, your lockfile contains an old version of Grunt's
package `grunt-legacy-util`. Run `npm update grunt-legacy-util` to get at
least version 2.0.2, which supports the current Node.js.

## Getting started

This guide assumes that you are familiar with the use of
[npm](https://npmjs.com "Homepage of npm") and
[grunt](https://gruntjs.com "Homepage of grunt").  
The plugin can be installed using the following command:

```bash
npm install grunt-call-rollup --save-dev
```

Once installed, the plugin can be loaded from within your Gruntfile:

```javascript
grunt.loadNpmTasks("grunt-call-rollup");
```

Set up the task configuration as described below (see usage) and run the task:

```bash
grunt call_rollup
```

Of course, the task can be integrated into any complex build process.

## Usage

The following examples assume that the package
[`load-grunt-config-files`](https://www.npmjs.com/package/load-grunt-config-files)
loads the configuration. It does not load plugins: your Gruntfile still needs
`grunt.loadNpmTasks("grunt-call-rollup")`, or the package
[`load-grunt-plugin-tasks`](https://www.npmjs.com/package/load-grunt-plugin-tasks),
which loads all Grunt plugins of your project with one call.

Alternatively, the configuration can be integrated directly into the `Gruntfile.js`.

```javascript
// file call_rollup.js
module.exports = function ( grunt, options ) {
  return {
    options: {
      config: ".config/rollup.config.js" // path to Rollup configuration file
                        // 'config' is [required!] in either these task-level
                        // 'options' or in the 'options' of a target
    },
    always: { // target 'always' of Grunt multitask 'call_rollup'
      options: {        // options of a target extend and override the task-level options
        dryrun: false,  // runs Rollup, also with DRYRUN=true
        override: {     // [optional!] Rollup's command-line options, which
                        // override the values found in the Rollup config file
          output: { format: "es" }
        }
      }
    }
  };
};
```

### Options

Grunt passes the options on without checking them; the task checks them
before it does any work. A target can reset an option of the task level
with `null`. Keys the task does not know are ignored.

Functions are not supported as option values, neither as an option nor
inside one. A Grunt configuration is data: a configuration in a `*.json`
file cannot hold a function, and no option of this task needs one.
Rollup gets `override` as its command-line options, which are strings:
a function cannot be passed on as part of a command line.
A function anywhere in the options, also under a key the task does not
know, makes the task fail before it does any work: the task copies its
options with `structuredClone`, which rejects a function with a
`DataCloneError`.

#### config

The path of the Rollup configuration file. It is required and has no
default.

The task passes the path unchanged to Rollup's `loadConfigFile`, and
Rollup decides which files it can load: see
[Rollup's configuration files](https://rollupjs.org/command-line-interface/#configuration-files).
The task does not convert the file and does not catch Rollup's errors.
A `*.json` file, for example, fails with Node.js' error
`ERR_IMPORT_ATTRIBUTE_MISSING`, which Rollup passes on. Options of Rollup
for loading the configuration, such as `configPlugin`, can be given with
`override`; whether they help depends on your Rollup version.

| Value | Result |
| --- | --- |
| a non-empty string | Rollup loads the file; if it cannot load it, Rollup fails |
| not set, `undefined`, `null` | the task fails |
| any other value (also `false` and `""`) | the task fails |

#### override

Options that Rollup merges into the loaded configuration as if they were
given on its command line: flat keys such as `treeshake: false`, and keys
of the output as an object, such as `output: { format: "es" }`. A key
with a dot, such as `"output.format"`, has no effect: Rollup only warns
about an unknown flag and builds with the configuration file. The task
does not check the keys; Rollup decides about them. See
[Rollup's command-line flags](https://rollupjs.org/command-line-interface/#command-line-flags).

| Value | Result |
| --- | --- |
| not set, `undefined`, `null` | the configuration file applies unchanged |
| any other value | passed on to Rollup unchanged; Rollup warns about keys it does not know, and fails if it cannot use a value |

#### dryrun

`dryrun` only loads the Rollup configuration and logs it; Rollup does not
build or write anything. The first of these that is set applies:

1. the option `dryrun`,
2. the environment variable `DRYRUN`,
3. the default `false`.

| Value of the option `dryrun` | Result |
| --- | --- |
| `true` | dry run |
| `false` | Rollup runs, also if `DRYRUN` is `"true"` |
| not set, `undefined`, `null` | `DRYRUN` decides |
| any other value (also `"true"` and `"false"`) | the task fails |

| Value of the environment variable `DRYRUN` | Result |
| --- | --- |
| `"true"` | dry run |
| `"false"` | Rollup runs |
| not set, `""` | the default `false`: Rollup runs |
| any other value (`"1"`, `"yes"`, `"TRUE"`) | the task fails |

`DRYRUN` is read only if the option is not set. The variable is meant for
all db-developer Grunt plugins with a `dryrun` option, so that one
variable sends all of them into a dry run without a change to the
Gruntfile:

```bash
DRYRUN=true grunt call_rollup
```

A target that must always run sets the option, which wins over the
variable:

```javascript
always: { options: { dryrun: false }}   // runs Rollup, also with DRYRUN=true
```

The task reads `DRYRUN` since version 3.0.0. If your environment already
sets `DRYRUN` for another tool, the task runs dry (`"true"`) or fails (any
value but `"true"`, `"false"` and `""`). Set the option `dryrun` in the
targets, or empty the variable for the Grunt run, which counts as not set:

```bash
DRYRUN= grunt call_rollup
```

The option itself takes only `true` or `false`. A value from somewhere
else, e.g. from another environment variable, is a string, and
`Boolean( "false" )` is `true`; convert it yourself, the task rejects a
string instead of guessing its meaning:

```javascript
options: { dryrun: process.env.ROLLUP_DRYRUN === "true" }   // only "true" switches it on
```

### How the task works

`grunt-call-rollup` does **not** invoke Rollup via the command line, `npx`, or a binary from
`node_modules/.bin`. Instead, Rollup is executed directly using its JavaScript API.

This means:

- No shell execution is involved
- No dependency on a globally installed Rollup binary
- Full control over the Rollup configuration object at runtime

If the configuration cannot be loaded or Rollup fails, the task fails with that
error. To see where it occurred, run the task with the Grunt option `--stack`:
it prints the stack trace of the error.

## Versioning

`grunt-call-rollup` follows [Semantic Versioning](https://semver.org/).

The public interface of the plugin is:

- the task name `call_rollup` and its registration with
  `grunt.loadNpmTasks( "grunt-call-rollup" )`
- the task options documented in section [options](#options) (`config`,
  `override` and `dryrun`), together with their defaults, the values they
  accept, and the environment variable `DRYRUN`
- the documented behavior: the task loads the Rollup configuration file
  with Rollup's JavaScript API as described in
  [How the task works](#how-the-task-works), applies `override`, writes
  every bundle (or only logs the configuration with `dryrun`), and fails if
  the configuration cannot be loaded or Rollup fails
- the supported Node.js, Grunt and Rollup versions (see
  [Requirements](#requirements))

Not part of the public interface:

- the modules in `src/lib/` and the API documentation generated from them
- the log messages of the task
- Rollup itself: its configuration options, plugins and output come with
  the Rollup version of the consuming project

Changes are classified as follows:

- **Major:** removing or renaming the task or an option; changing a
  documented default; making the task fail where it succeeded before, or
  the other way round, except for a shared environment variable or a bug
  fix (see Minor); raising the minimum Node.js, Grunt or Rollup version
  (the lower bound of a peer dependency); moving a package from
  `dependencies` to `peerDependencies`.
- **Minor:** new options, additional accepted values for an option;
  marking an option as deprecated without removing it; reading an
  environment variable that all db-developer Grunt plugins share, such as
  `DRYRUN` (see [dryrun](#dryrun)), although an environment that already
  sets it for another purpose has to change it; bug fixes that restore
  documented behavior but can make a run fail that succeeded by mistake
  before; the CHANGELOG names them.
- **Patch:** bug fixes that restore documented behavior, unless they can
  make a passing run fail (see Minor); documentation; internal changes in
  `src/lib/` and changes to build and tests that leave the public
  interface unchanged; updates of `devDependencies`.
- In doubt, a change is major.

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in
this README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).
Issues for a breaking change carry the label `breaking`.

[\[TOP\]](#grunt-call-rollup) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
