/**
 * Custom Assertion: elementCount
 *
 * Verifies that the number of elements matching a selector equals
 * the expected count. Useful for checking list lengths, table rows,
 * search results, etc.
 *
 * Usage:
 *   browser.assert.elementCount('.todo-item', 5);
 *   browser.assert.elementCount('table tbody tr', 10, 'Table should have 10 rows');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-assertions.html
 */

const util = require('util');

exports.assertion = function (selector, expectedCount, msg) {
  const DEFAULT_MSG = 'Testing if element <%s> count equals %d.';

  this.message = msg || util.format(DEFAULT_MSG, selector, expectedCount);

  this.expected = function () {
    return expectedCount;
  };

  this.pass = function (value) {
    return value === expectedCount;
  };

  this.value = function (result) {
    return result.value;
  };

  this.command = function (callback) {
    return this.api.elements('css selector', selector, function (result) {
      const count = (result && result.value) ? result.value.length : 0;
      callback({ value: count });
    });
  };
};
