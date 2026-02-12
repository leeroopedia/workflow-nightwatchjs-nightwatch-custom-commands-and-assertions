/**
 * Custom Assertion: textContainsIgnoreCase
 *
 * Checks that the text content of an element contains the expected
 * substring, ignoring case. Useful when the casing of rendered text
 * varies (e.g. CSS text-transform).
 *
 * Usage:
 *   browser.assert.textContainsIgnoreCase('#heading', 'welcome');
 *   browser.assert.textContainsIgnoreCase('.status', 'success', 'Status should say success');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-assertions.html
 */

const util = require('util');

exports.assertion = function (selector, expected, msg) {
  const DEFAULT_MSG = 'Testing if text of <%s> contains "%s" (case-insensitive).';

  this.message = msg || util.format(DEFAULT_MSG, selector, expected);

  this.expected = function () {
    return expected.toLowerCase();
  };

  this.pass = function (value) {
    return value.toLowerCase().includes(expected.toLowerCase());
  };

  this.failure = function (result) {
    const failed = (result === false) ||
      (result && result.status === -1);

    if (failed) {
      this.message = msg || util.format(
        'Testing if text of <%s> contains "%s" (case-insensitive). Element could not be located.',
        selector, expected
      );
    }

    return failed;
  };

  this.value = function (result) {
    return result.value || '';
  };

  this.command = function (callback) {
    return this.api.getText(selector, callback);
  };
};
