// detect if object with multiple properties is written in single line
// For example this is confusing `margins: {top: 20, bottom: 20, left: 20, right: 90}`
/* global module */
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
                
    ObjectExpression: function (node) {
      var nProperties = node.properties.length;
      if (nProperties > 1) {
        var nLines = node.loc.end.line - node.loc.start.line;
        if (nLines < nProperties) {
          contextSourceCode.report(node, 'too many object properties (' + nProperties +
            ') written in ' + (nLines + 1) + ' line(s)');
        }
      }
    }
  
              };
}
};
