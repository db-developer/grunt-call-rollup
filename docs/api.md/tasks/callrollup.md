
<br><a name="module_grunt-call-rollup/tasks/callrollup"></a>

## grunt-call-rollup/tasks/callrollup
> src/lib/tasks/callrollup.js: grunt-call-rollup
> 
>  Implements the core logic of the `call_rollup` Grunt multitask.
> 
>  This module provides functions for loading Rollup, reading config files,
>  preparing task options, executing Rollup bundles, and registering the task.


* [grunt-call-rollup/tasks/callrollup](#module_grunt-call-rollup/tasks/callrollup)
    * [.getPackage(grunt, [pkg])](#module_grunt-call-rollup/tasks/callrollup.getPackage) ⇒ <code>Object</code>
    * [.readConfig(grunt, config, [cmdline])](#module_grunt-call-rollup/tasks/callrollup.readConfig) ⇒ <code>Promise.&lt;{options: Array.&lt;Object&gt;, warnings: Object}&gt;</code>
    * [.writeAndClose(bundle, outputs)](#module_grunt-call-rollup/tasks/callrollup.writeAndClose) ⇒ <code>Promise.&lt;void&gt;</code>
    * [.execute(grunt, task, obj)](#module_grunt-call-rollup/tasks/callrollup.execute) ⇒ <code>Promise.&lt;Object&gt;</code>
    * [.runTask(grunt, task)](#module_grunt-call-rollup/tasks/callrollup.runTask) ⇒ <code>Promise.&lt;Object&gt;</code>
    * [.createTaskFunction(grunt, [run])](#module_grunt-call-rollup/tasks/callrollup.createTaskFunction) ⇒ <code>function</code>
    * [.registerMultiTask(grunt)](#module_grunt-call-rollup/tasks/callrollup.registerMultiTask)


<br><a name="module_grunt-call-rollup/tasks/callrollup.getPackage"></a>

### grunt-call-rollup/tasks/callrollup.getPackage(grunt, [pkg]) ⇒ <code>Object</code>
> Loads a Node.js package, defaulting to `rollup`.
> 
>  This function attempts to `require()` the given package name and
>  returns the module. If the package cannot be found, an optional Grunt
>  error is logged and the error of `require()` is thrown (#103).

**Returns**: <code>Object</code> - The required module.  
**Throws**:

- <code>Error</code> If the package cannot be loaded.


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| grunt | <code>grunt</code> |  | The Grunt runtime instance, used for logging errors. |
| [pkg] | <code>string</code> | <code>&quot;\&quot;rollup\&quot;&quot;</code> | The name of the package to require. |


<br><a name="module_grunt-call-rollup/tasks/callrollup.readConfig"></a>

### grunt-call-rollup/tasks/callrollup.readConfig(grunt, config, [cmdline]) ⇒ <code>Promise.&lt;{options: Array.&lt;Object&gt;, warnings: Object}&gt;</code>
> Loads and parses a Rollup configuration file.
> 
>  This function attempts to load a Rollup config file using Rollup's
>  `loadConfigFile` helper, which decides which files it can load (e.g.
>  not a JSON file, #142). Optional `cmdline` parameters can override
>  configuration entries.
> 
>  All warnings emitted by Rollup during config loading are flushed.
> 
>  Both parameters are passed to Rollup unchanged: the options module has
>  validated `config`, and Rollup decides about `cmdline` (#89).

**Returns**: <code>Promise.&lt;{options: Array.&lt;Object&gt;, warnings: Object}&gt;</code> - Resolves with
         the loaded configuration and warnings object.  
**Throws**:

- <code>Error</code> If Rollup cannot load the configuration.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance, used for logging errors. |
| config | <code>string</code> | Path to the Rollup configuration file. |
| [cmdline] | <code>Object</code> | Optional command-line overrides for configuration. |


<br><a name="module_grunt-call-rollup/tasks/callrollup.writeAndClose"></a>

### grunt-call-rollup/tasks/callrollup.writeAndClose(bundle, outputs) ⇒ <code>Promise.&lt;void&gt;</code>
> Writes all outputs of a bundle, then closes the bundle, so that Rollup
>  runs the `closeBundle` hook of every plugin (#95).
> 
>  The bundle is closed only after every write has settled, also if one
>  of them fails. Errors:
>    - writing fails: the first error of a write;
>    - closing fails: an error that says so, with the error of Rollup as
>      `cause`;
>    - both fail: an error that says so and gives the message of the
>      closing error, with the first error of a write as `cause`. Rollup 4
>      reports such an error of `closeBundle`; later versions drop it after
>      a failed write and pass the write error to `closeBundle` instead.

**Returns**: <code>Promise.&lt;void&gt;</code> - Resolves after the bundle is closed  
**Throws**:

- <code>Error</code> If writing or closing fails
- <code>TypeError</code> If `bundle` or `outputs` is missing


| Param | Type | Description |
| --- | --- | --- |
| bundle | <code>Object</code> | The bundle returned by `rollup.rollup()` |
| outputs | <code>Array.&lt;Object&gt;</code> | The output options of the configuration |


<br><a name="module_grunt-call-rollup/tasks/callrollup.execute"></a>

### grunt-call-rollup/tasks/callrollup.execute(grunt, task, obj) ⇒ <code>Promise.&lt;Object&gt;</code>
> Executes the Rollup bundler using the provided task options.
> 
> This function performs the following steps:
>   1. Validates the presence of the `obj` wrapper; its properties have
>      been validated by the options module (#89).
>   2. Loads the Rollup configuration via `readConfig`.
>   3. If `dryrun` is true, only logs the loaded configuration.
>   4. Otherwise, logs it with `--verbose`, loads the Rollup package and
>      executes each bundle: builds it, writes all of its outputs and
>      closes it, so that the `closeBundle` hooks of the plugins run (#95).
>      The bundles are executed one after the other; the first error
>      ends the task.
> 
> The log message is built only when it is logged. If it cannot be built,
> it says so, and the task goes on (#89).

**Returns**: <code>Promise.&lt;Object&gt;</code> - Resolves with either the original `obj` (for dryrun) or the Rollup instance.  
**Throws**:

- <code>Error</code> If `obj` is missing, or if configuration loading or Rollup fails.
         If closing a bundle fails, the error says so and has the error
         of Rollup, or the first error of a write, as `cause`.


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| grunt | <code>grunt</code> |  | The Grunt runtime instance for logging. |
| task | <code>grunt.task</code> |  | The current Grunt task instance. |
| obj | <code>Object</code> |  | Wrapper object containing `config`, `override`, and `dryrun` properties. |
| obj.config | <code>string</code> |  | Path to the Rollup config file. |
| [obj.override] | <code>Object</code> |  | Optional command-line overrides for the configuration. |
| [obj.dryrun] | <code>boolean</code> | <code>false</code> | If true, only prints the planned execution without running Rollup. |


<br><a name="module_grunt-call-rollup/tasks/callrollup.runTask"></a>

### grunt-call-rollup/tasks/callrollup.runTask(grunt, task) ⇒ <code>Promise.&lt;Object&gt;</code>
> Runs the `call_rollup` task for the given Grunt task instance.
> 
>  This function performs the full execution pipeline:
>    1. Converts task-specific options into an options object via `toArgs`.
>    2. Executes Rollup with the resolved options using `execute`.
> 
>  It returns a Promise that resolves once the task has completed, either
>  successfully or with a Rollup instance.

**Returns**: <code>Promise.&lt;Object&gt;</code> - Resolves with the Rollup instance or task options, depending on execution.  
**Throws**:

- <code>Error</code> If option resolution or Rollup execution fails.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance. |
| task | <code>grunt.task</code> | The current Grunt task instance. |


<br><a name="module_grunt-call-rollup/tasks/callrollup.createTaskFunction"></a>

### grunt-call-rollup/tasks/callrollup.createTaskFunction(grunt, [run]) ⇒ <code>function</code>
> Creates the function Grunt calls when the `call_rollup` task runs.
> 
>  Grunt ignores a Promise returned by a task function. The created
>  function therefore marks itself as asynchronous with `this.async()`
>  and finishes the task only after `run` has settled: with `done()` if
>  it resolves, with `done( error )` if it rejects or throws. Grunt then
>  reports the message of the error and, with `--stack`, its stack trace
>  (#174). A value that is no Error is wrapped in one, because Grunt would
>  take e.g. `done( undefined )` for a success.

**Returns**: <code>function</code> - The task function; Grunt calls it with the task as `this`.  
**Throws**:

- <code>TypeError</code> If `grunt` is missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance passed to `run`. |
| [run] | <code>function</code> | Runs the task and returns a Promise; defaults to `runTask`. |


<br><a name="module_grunt-call-rollup/tasks/callrollup.registerMultiTask"></a>

### grunt-call-rollup/tasks/callrollup.registerMultiTask(grunt)
> Registers the `call_rollup` multitask with Grunt.
> 
>  This is the main integration point for `grunt-call-rollup` in a Gruntfile.
>  The task function comes from `createTaskFunction`: it delegates to
>  `runTask` and lets Grunt wait until the run has finished. A failed run
>  fails the task with its error.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance. |


<!-- markdownlint-disable-file -->
