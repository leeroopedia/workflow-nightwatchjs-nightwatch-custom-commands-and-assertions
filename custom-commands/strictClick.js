/**
 * Custom Command: strictClick
 *
 * Waits for an element to be visible before clicking it.
 * Prevents flaky tests caused by clicking elements that haven't
 * finished rendering.
 *
 * Usage:
 *   browser.strictClick('#submit-button');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = {
  command: function (selector) {
    return this.waitForElementVisible(selector)
      .click(selector);
  }
};
