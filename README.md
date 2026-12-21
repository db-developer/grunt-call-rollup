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
  - [Code coverage of tests for grunt-call-rollup](docs/grunt.md#code-coverage)
  - [Build grunt-call-rollup from scratch](docs/grunt.md#the-build-bundles-the-entry-module-with-rollup)
  - [NPM integration of grunt-call-rollup](docs/grunt.md#tasks)
  - [Frameworks used for testing, building, etc.](docs/frameworks.md)
  - [Design decisions and why the project deviates from common practice](docs/design-decisions.md)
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

The following examples assume that the Grunt plugin `load-grunt-config` is used.
Alternatively, the configuration can be integrated directly into the `Gruntfile.js`.

```javascript
// file call_rollup.js
module.exports = function ( grunt, options ) {
  return {
    options: {
      config: ".config/rollup.config.json" // path to Rollup configuration file
                        // 'config' is [required!] in either these task-level
                        // 'options' or in the 'options' of a target
    },
    always: { // target 'always' of Grunt multitask 'call_rollup'
      options: {        // options of a target extend and override the task-level options
        dryrun: true,   // outputs Rollup options but does not run Rollup
        override: {     // [optional!] a full or partial Rollup configuration which
                        // overrides the values found in the Rollup config file
        }
      }
    }
  };
};
```

### How the task works

`grunt-call-rollup` does **not** invoke Rollup via the command line, `npx`, or a binary from
`node_modules/.bin`. Instead, Rollup is executed directly using its JavaScript API.

This means:

- No shell execution is involved
- No dependency on a globally installed Rollup binary
- Full control over the Rollup configuration object at runtime

## Versioning

`grunt-call-rollup` follows [Semantic Versioning](https://semver.org/).

The public interface of the plugin is:

- the task name `call_rollup` and its registration with
  `grunt.loadNpmTasks( "grunt-call-rollup" )`
- the task options documented in section [usage](#usage) (`config`,
  `override` and `dryrun`), together with their defaults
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
  the other way round; raising the minimum Node.js, Grunt or Rollup
  version (the lower bound of a peer dependency); moving a package from
  `dependencies` to `peerDependencies`.
- **Minor:** new options, additional accepted values for an option;
  marking an option as deprecated without removing it.
- **Patch:** bug fixes that restore documented behavior; documentation;
  internal changes in `src/lib/` and changes to build and tests that leave
  the public interface unchanged; updates of `devDependencies`.
- In doubt, a change is major.

[\[TOP\]](#grunt-call-rollup) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
