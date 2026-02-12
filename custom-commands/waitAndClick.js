/**
 * Custom Command: waitAndClick (ES6 Class Style)
 *
 * An async class-based custom command that waits for an element
 * to be both present in the DOM and visible, then clicks it.
 * Demonstrates the ES6 class pattern for custom commands.
 *
 * Usage:
 *   browser.waitAndClick('#dynamic-button');
 *   browser.waitAndClick('#dynamic-button', 5000);
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = class WaitAndClick {
  async command(selector, timeout = 10000) {
    await this.api.waitForElementPresent(selector, timeout);
    await this.api.waitForElementVisible(selector, timeout);
    await this.api.click(selector);
  }
};
