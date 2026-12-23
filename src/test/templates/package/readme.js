/**
 *  Input of the README examples in the empty project of the task
 *  "test_package". Tree-shaking removes the call marked as pure; with the
 *  override 'treeshake: false' it stays in the bundle (#142).
 */
"use strict";

/*#__PURE__*/ String( "kept without tree-shaking" );

module.exports.marker = "bundled by the README example";
