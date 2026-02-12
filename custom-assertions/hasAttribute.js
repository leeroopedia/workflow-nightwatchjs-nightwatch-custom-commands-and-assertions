/**
 * Custom Assertion: hasAttribute
 *
 * Checks that a given element's attribute matches an expected value.
 * Based on the official Nightwatch custom assertion pattern.
 *
 * Usage:
 *   browser.assert.hasAttribute('#email', 'type', 'email');
 *   browser.assert.hasAttribute('#submit', 'disabled', 'true', 'Submit should be disabled');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-assertions.html
 */

const util = require('util');

exports.assertion = function (selector, attribute, expected, msg) {
  const DEFAULT_MSG = 'Testing if attribute %s of <%s> equals "%s".';
  const MSG_ELEMENT_NOT_FOUND = `${DEFAULT_MSG} Element could not be located.`;
  const MSG_ATTR_NOT_FOUND = `${DEFAULT_MSG} Element does not have a %s attribute.`;

  this.message = msg || util.format(DEFAULT_MSG, attribute, selector, expected);

  this.expected = function () {
    return expected;
  };

  this.pass = function (value) {
    return value === expected;
  };

  this.failure = function (result) {
    const failed = (result === false) ||
      (result && (result.status === -1 || result.value === null));

    if (failed) {
      let defaultMsg = MSG_ELEMENT_NOT_FOUND;
      if (result && result.value === null) {
        defaultMsg = MSG_ATTR_NOT_FOUND;
      }
      this.message = msg || util.format(defaultMsg, attribute, selector, expected, attribute);
    }

    return failed;
  };

  this.value = function (result) {
    return result.value;
  };

  this.command = function (callback) {
    return this.api.getAttribute(selector, attribute, callback);
  };
};
