
<br><a name="module_grunt-call-rollup/options/callrollup"></a>

## grunt-call-rollup/options/callrollup
> src/lib/options/callrollup.js: grunt-call-rollup
> 
>  Reads and validates the options of the task and converts them into the
>  options object used for executing Rollup.


* [grunt-call-rollup/options/callrollup](#module_grunt-call-rollup/options/callrollup)
    * [.getOptions()](#module_grunt-call-rollup/options/callrollup.getOptions) ⇒ <code>Object</code>
    * [.getConfig(value)](#module_grunt-call-rollup/options/callrollup.getConfig) ⇒ <code>string</code>
    * [.getDryrun([value])](#module_grunt-call-rollup/options/callrollup.getDryrun) ⇒ <code>boolean</code>
    * [.getOverride([value])](#module_grunt-call-rollup/options/callrollup.getOverride) ⇒ <code>\*</code>
    * [.resolve(values)](#module_grunt-call-rollup/options/callrollup.resolve) ⇒ <code>Object</code>
    * [.getTaskOptions(task)](#module_grunt-call-rollup/options/callrollup.getTaskOptions) ⇒ <code>Object</code>
    * [.toArgs(grunt, task, [options])](#module_grunt-call-rollup/options/callrollup.toArgs) ⇒ <code>Object</code>


<br><a name="module_grunt-call-rollup/options/callrollup.getOptions"></a>

### grunt-call-rollup/options/callrollup.getOptions() ⇒ <code>Object</code>
> Returns the default options for the `call_rollup` task.
> 
>  Every call returns a new object. `config` is a required option and has
>  no default (#89).

**Returns**: <code>Object</code> - default options object  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| dryrun | <code>boolean</code> | `false`: Rollup runs and writes every output |


<br><a name="module_grunt-call-rollup/options/callrollup.getConfig"></a>

### grunt-call-rollup/options/callrollup.getConfig(value) ⇒ <code>string</code>
> Validates the option `config`, the path of the Rollup configuration
>  file. It is a required option: only a non-empty string is valid (#89).
>  Whether the file exists is decided by Rollup.

**Returns**: <code>string</code> - `value`, unchanged  
**Throws**:

- <code>TypeError</code> If `value` is not a non-empty string (also if
                          it is not set, `undefined`, `null` or `false`)


| Param | Type | Description |
| --- | --- | --- |
| value | <code>string</code> | The value of the option `config` |


<br><a name="module_grunt-call-rollup/options/callrollup.getDryrun"></a>

### grunt-call-rollup/options/callrollup.getDryrun([value]) ⇒ <code>boolean</code>
> Determines whether the task runs as a dry run (#89). The first of
>  these that is set applies:
> 
>  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
>     count as not set;
>  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
>     or `""` counts as not set;
>  3. the default `false`.
> 
>  `DRYRUN` is read only if the option is not set.

**Returns**: <code>boolean</code> - `true` for a dry run  
**Throws**:

- <code>TypeError</code> If `value` is neither `true`, `false`,
                                  `null` nor `undefined`, or if the option
                                  is not set and `DRYRUN` is neither
                                  `"true"`, `"false"` nor `""`. Strings
                                  are not accepted as option values.


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>boolean</code>, <code>null</code> | The value of the option `dryrun` |


<br><a name="module_grunt-call-rollup/options/callrollup.getOverride"></a>

### grunt-call-rollup/options/callrollup.getOverride([value]) ⇒ <code>\*</code>
> Returns the option `override`, which Rollup merges as its command-line
>  options. It is not checked: Rollup decides about it (#89).

**Returns**: <code>\*</code> - `undefined` for `null`, otherwise `value` unchanged  

| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>\*</code> | The value of the option `override` |


<br><a name="module_grunt-call-rollup/options/callrollup.resolve"></a>

### grunt-call-rollup/options/callrollup.resolve(values) ⇒ <code>Object</code>
> Validates a set of task options and returns the effective options.
>  Unknown keys are dropped. `values` is not copied: pass a copy, not
>  Grunt's object.

**Returns**: <code>Object</code> - A new object
                           with the effective options  
**Throws**:

- <code>TypeError</code> If an option has an invalid value (see `getConfig`,
                           `getDryrun`), or if `values` is `null` or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| values | <code>Object</code> | The task options (a copy, not Grunt's object) |


<br><a name="module_grunt-call-rollup/options/callrollup.getTaskOptions"></a>

### grunt-call-rollup/options/callrollup.getTaskOptions(task) ⇒ <code>Object</code>
> Returns the effective options of the current target of the
>  `call_rollup` task: `config`, `dryrun` and `override`, validated as
>  described for their functions. Unknown keys are dropped.
> 
>  The options of `task.options()` are deep-copied first, so neither the
>  task configuration nor the defaults are changed; every call returns a
>  new object. The copy is made with `structuredClone`, which rejects a
>  function anywhere in the options; the task has no check of its own for
>  functions (#144).

**Returns**: <code>Object</code> - Resolved task options  
**Throws**:

- <code>DOMException</code> `DataCloneError`, if the options hold a function
- <code>TypeError</code> If `config` or `dryrun` has an invalid value,
                             or `DRYRUN` is invalid (see `getConfig`, `getDryrun`)


| Param | Type | Description |
| --- | --- | --- |
| task | <code>grunt.task</code> | The current Grunt task instance |


<br><a name="module_grunt-call-rollup/options/callrollup.toArgs"></a>

### grunt-call-rollup/options/callrollup.toArgs(grunt, task, [options]) ⇒ <code>Object</code>
> Converts task-specific options for the `call_rollup` task into
>  a plain options object used for executing Rollup.
> 
>  If an `options` object is provided explicitly, it is deep-cloned
>  using `structuredClone()` and validated like the task options.
>  Otherwise, task options are resolved via `getTaskOptions()`.

**Returns**: <code>Object</code> - Resolved options object  
**Throws**:

- <code>Error</code> If required parameters are missing
- <code>TypeError</code> If an option has an invalid value (see `getTaskOptions`)


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance |
| task | <code>grunt.task</code> | The current Grunt task instance |
| [options] | <code>Object</code> | Optional task options override |


<!-- markdownlint-disable-file -->
