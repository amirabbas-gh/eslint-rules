module.exports = {
  meta: {
    docs: {},
    schema: []
  },
  create: function (context) {
    const contextSourceCode = context.sourceCode ?? context.getSourceCode();
  'use strict';
  return {
    Function: function (node) {
      contextSourceCode.report(node, 'for loops are not allowed', { identifier: node.name });
    }
  };
}
};
