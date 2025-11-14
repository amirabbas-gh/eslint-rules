function isFunction(node) {
  'use strict';
  return node.type === 'FunctionExpression';
}

function isSingleCall(node) {
  'use strict';
  return node.body &&
    node.body.type === 'BlockStatement' &&
    node.body.body.length === 1 &&
    node.body.body[0].type === 'ExpressionStatement' &&
    node.body.body[0].expression.type === 'CallExpression';
}

function hasSameArguments(node) {
  'use strict';
  var topArguments = node.params;
  var innerArguments = node.body.body[0].expression.arguments;

  return topArguments.length === innerArguments.length &&
    topArguments.every(function (arg, k) {
      return innerArguments[k].name === arg.name;
    });
}

function isPotentialPointFree(node) {
  'use strict';
  return isFunction(node) &&
    isSingleCall(node) &&
    hasSameArguments(node);
}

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

  // read http://bahmutov.calepin.co/point-free-programming-is-not-pointless.html
  // for advantages of point-free programming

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
                
    FunctionExpression: function (node) {
      // console.log('function expression', node.id && node.id.name);

      if (isPotentialPointFree(node)) {
        // console.log('potential point-free candidate', node.id && node.id.name);
        // console.log(node.body.body[0].expression.arguments);
        contextSourceCode.report(node, node.id && node.id.name || 'function' + ' could potentially be point-free');
      }
    }
  
              };
}
};
