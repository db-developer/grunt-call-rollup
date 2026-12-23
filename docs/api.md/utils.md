
<br><a name="module_grunt-call-rollup/utils"></a>

## grunt-call-rollup/utils
> src/lib/utils.js: grunt-call-rollup
> 
>  Helper functions of the tasks module: the log message of the loaded
>  Rollup configuration.


<br><a name="module_grunt-call-rollup/utils.logmessage"></a>

### grunt-call-rollup/utils.logmessage([options], [warnings]) ⇒ <code>string</code>
> Builds the log message of the loaded Rollup configuration.
> 
>  `JSON.stringify` drops the functions of the configuration. If it fails
>  (e.g. for a configuration with a cycle), the message says that the
>  configuration cannot be shown, and why; the task goes on (#89).

**Returns**: <code>string</code> - The log message; `null` is shown as
                                 `null`, `undefined` is left out  

| Param | Type | Description |
| --- | --- | --- |
| [options] | <code>Array.&lt;Object&gt;</code> | The loaded Rollup configuration |
| [warnings] | <code>Object</code> | The warnings object of `loadConfigFile` |


<!-- markdownlint-disable-file -->
