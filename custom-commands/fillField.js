/**
 * Custom Command: fillField
 *
 * Clears an input field and types a new value into it.
 * Waits for the element to be visible first, then clears any
 * existing content before setting the new value.
 *
 * Usage:
 *   browser.fillField('#email', 'user@example.com');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = {
  command: function (selector, value) {
    return this
      .waitForElementVisible(selector)
      .clearValue(selector)
      .setValue(selector, value);
  }
};
