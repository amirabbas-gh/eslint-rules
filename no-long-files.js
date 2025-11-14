module.exports = {
    meta: {
        docs: {},
    fixable: "code",
        schema: []
    },
    create: function (context) {
    let newCurrentCodePath;
    let newCurrentSegments;
    const allCurrentSegments = [];
    
        const contextSourceCode = context.sourceCode ?? context.getSourceCode();
  'use strict';

  // TODO use context.getSourceLines()
  var src = require('fs').readFileSync(contextSourceCode.getFilename(), 'utf-8');
  var linesN = src.split(require('os').EOL).length;
  // console.log(context.getFilename(), 'has', linesN, 'lines');

  var limit = parseInt(context.options[0]);
  if (limit > 0 && linesN > limit) {
    contextSourceCode.report({
      loc: {
        start: { line: 0 }
      }
    }, 'file line count ' + linesN + ' exceeded line limit ' + limit);
  }

  return {
                onCodePathStart(codePath) {
                  newCurrentCodePath = codePath;
                  allCurrentSegments.push(newCurrentSegments);
                  newCurrentSegments = new Set();
                },
                onCodePathEnd(codePath) {
                  newCurrentCodePath = codePath.upper;
                  newCurrentSegments = allCurrentSegments.pop();
                },
                onCodePathSegmentStart(segment) {
                  newCurrentSegments.add(segment);
                },
                onCodePathSegmentEnd(segment) {
                  newCurrentSegments.delete(segment);
                },
                onUnreachableCodePathSegmentStart(segment) {
                  newCurrentSegments.add(segment);
                },
                onUnreachableCodePathSegmentEnd(segment) {
                  newCurrentSegments.delete(segment);
                },
                
              };
}
};
