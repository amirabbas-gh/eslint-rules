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
                
    Function: function (node) {
      contextSourceCode.report(node, 'for loops are not allowed', { identifier: node.name });
    }
  
              };
}
};
