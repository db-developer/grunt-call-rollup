# Roadmap

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `grunt-call-rollup` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

A thin Grunt task that runs Rollup with the configuration file a project
already has. The task checks its own options, calls Rollup's JavaScript
API and leaves everything else to Rollup. A run that succeeds should mean
that every bundle is written and closed, and a run that fails should say
why.

## Current state

- The multi-task `call_rollup` loads a Rollup configuration file with
  Rollup's own `loadConfigFile` and builds with Rollup's JavaScript API,
  without a shell or a global installation.
- `override` passes Rollup's command-line options on unchanged; they win
  over the values of the configuration file.
- A configuration file can export several configurations with several
  outputs each. The task closes every bundle after its outputs are
  written, so that the `closeBundle` hooks of the plugins run.
- `config` and `dryrun` are validated before Rollup starts.
- `dryrun` and the environment variable `DRYRUN` only load the
  configuration and log it.
- There are no runtime dependencies; Grunt and Rollup are peer
  dependencies. The packed plugin is tested with the current and with the
  lowest supported versions of both, including the examples of the README.

## Planned releases

None yet.

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

<!-- volatile end -->

## Known limits

- Rollup decides which configuration files it can load and which keys of
  `override` it knows. A JSON configuration fails; an unknown key only
  causes a warning, and the build goes on without it (see
  [Options](../README.md#options)).
- The task builds once. Rollup's watch mode is not supported.
- The configurations of a file are built one after the other, and the
  first error ends the task. Bundles that are already written stay.
- The logged configuration is JSON: functions, such as the hooks of
  plugins, are missing in it. A configuration that refers to itself cannot
  be shown; the build is not affected.
- Functions in the options are not supported (see
  [Options](../README.md#options)).
- Newer versions of Node.js, Grunt and Rollup are allowed without an upper
  bound, but not tested.

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
