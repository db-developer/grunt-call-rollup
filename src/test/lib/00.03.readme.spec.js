/**
 *  src/test/lib/00.03.readme.spec.js: grunt-call-rollup
 *
 *  Compares the code examples in README.md with their tested copies, so that
 *  a change of only one side fails. The copies are templates of the empty
 *  project (src/test/templates/package/), where the tests of the packed plugin
 *  run them (src/test/package/90.01.package.spec.js). A block without a copy
 *  is an exception with a reason.
 *
 *//*
 *  Issues:
 *  - #201 test: compare the code examples of the README with their tested copies
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs        = require( "node:fs"   );
const path      = require( "node:path" );
const expect    = require( "expect.js" );

const ROOT      = path.resolve( __dirname, "../../.." );
const TEMPLATES = path.join( ROOT, "src/test/templates/package" );
const README    = fs.readFileSync( path.join( ROOT, "README.md" ), "utf8" );

/** The templates that hold the copies of the examples. */
const COPIES    = [ "Gruntfile.js", "call_rollup.js" ]
                  .map(( file ) => normalize( fs.readFileSync( path.join( TEMPLATES, file ), "utf8" )));

/** The blocks without a copy; each entry is the whole code of exactly one block. */
const EXCEPTIONS = [
  { language: "bash", code: "npm install grunt-call-rollup --save-dev", reason: "installation" },
  { language: "bash", code: "grunt call_rollup",                        reason: "90.01.package.spec.js runs the task, one target at a time" },
  { language: "bash", code: "DRYRUN=true grunt call_rollup",            reason: "90.01.package.spec.js runs target 'valid' with DRYRUN=true" },
  { language: "bash", code: "DRYRUN= grunt call_rollup",                reason: "90.01.package.spec.js runs target 'valid' with DRYRUN=\"\"" }
];

/** Returns the fenced code blocks of a Markdown text, also indented ones, with the line of their opening fence. */
function getBlocks( markdown ) {
  return [ ...markdown.matchAll( /^[ \t]*(`{3,}|~{3,})[ \t]*([^\s`]*)[^\n`]*\n([\s\S]*?)^[ \t]*\1[ \t]*$/gm )]
         .map(( match ) => ({ language: match[ 2 ], code: match[ 3 ],
                              line: markdown.slice( 0, match.index ).split( "\n" ).length }));
}

/** Returns JavaScript code without comments and white space, to compare it with other code. */
function normalize( code ) {
  return code.replace( /\/\*[\s\S]*?\*\//g, "" ).replace( /\/\/.*$/gm, "" ).replace( /\s+/g, "" );
}

/** Tells whether an exception stands for a block. */
function isException( exception, block ) {
  return exception.language === block.language && exception.code === block.code.trim();
}

/** Returns a message for every block without a copy, and for every exception that does not match exactly one block. */
function findProblems( markdown, copies, exceptions ) {
  const blocks = getBlocks( markdown );
  return [
    ...blocks.filter(( block ) => !exceptions.some(( exception ) => isException( exception, block )))
             .filter(( block ) => !copies.some(( copy ) => copy.includes( normalize( block.code ))))
             .map(( block ) => `README.md:${ block.line } (${ block.language }) differs from its tested copy`),
    ...exceptions.filter(( exception ) => blocks.filter(( block ) => isException( exception, block )).length !== 1 )
                 .map(( exception ) => `the exception "${ exception.code }" does not match exactly one block` )
  ];
}

describe( "00.03.readme.spec.js", () => {
  const examples = getBlocks( README ).filter(( block ) => !EXCEPTIONS.some(( exception ) => isException( exception, block )));

  describe( "Testing the code examples of the README (#201).", () => {
    it( "should find examples to compare", () => {
        expect( examples ).not.to.be.empty();
    });
    it( "every code block should have a tested copy or be an exception", () => {
        expect( findProblems( README, COPIES, EXCEPTIONS )).to.eql([ ]);
    });
    for ( const { code, language, line } of examples ) {
      it( `the example in line ${ line } should be reported, if it is changed`, () => {
          const changed = README.replace( code, () => code.replace( /[({]/, "$&changed" ));
          expect( changed ).not.to.be( README );
          expect( findProblems( changed, COPIES, EXCEPTIONS ))
            .to.eql([ `README.md:${ line } (${ language }) differs from its tested copy` ]);
      });
    }
  });

  describe( "Testing the comparison itself (#201).", () => {
    const block     = "```bash\ngrunt\n```\n";
    const exception = { language: "bash", code: "grunt", reason: "test" };

    it( "a missing copy should be reported", () => {
        expect( findProblems( "```javascript\nrun( 1 );\n```\n", [ "run(1);" ], [ ])).to.eql([ ]);
        expect( findProblems( "```javascript\nrun( 1 );\n```\n", [ ], [ ]))
          .to.eql([ "README.md:1 (javascript) differs from its tested copy" ]);
    });
    it( "an unknown block should be reported, also without a language, indented or with a space before the language", () => {
        for ( const [ language, text ] of [[ "",     "```\nunknown\n```\n"          ],
                                           [ "json", "  ```json\n  unknown\n  ```\n" ],
                                           [ "json", "``` json\r\nunknown\r\n```\r\n" ],
                                           [ "json", "~~~json\nunknown\n~~~\n"      ]]) {
          expect( findProblems( `text\n\n${ text }`, COPIES, [ ]))
            .to.eql([ `README.md:3 (${ language }) differs from its tested copy` ]);
        }
    });
    it( "an exception without a block, or with several blocks, should be reported", () => {
        const problem = "the exception \"grunt\" does not match exactly one block";
        expect( findProblems( block,         [ ], [ exception ])).to.eql([ ]);
        expect( findProblems( "",            [ ], [ exception ])).to.eql([ problem ]);
        expect( findProblems( block + block, [ ], [ exception ])).to.eql([ problem ]);
    });
    it( "comments, white space and line endings should not matter, everything else should", () => {
        expect( normalize( "/* a\n b */ run( { a: 1 } ); // why\r\n" )).to.be( normalize( "run({\n  a: 1\n});\n" ));
        expect( normalize( "run({ a: 1 });" )).not.to.be( normalize( "run({ a: 2 });" ));
    });
  });
});
