module.exports = {
  meta: {
    docs: {},
    schema: []
  },
  create: function (context) {
  'use strict';
  return {
    Function: function (node) {
      context.report({ node: node, message: 'for loops are not allowed', data: { identifier: node.name } });
    }
  };
}
};
