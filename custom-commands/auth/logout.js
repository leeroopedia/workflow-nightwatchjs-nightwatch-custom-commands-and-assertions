/**
 * Namespaced Custom Command: auth.logout
 *
 * Clicks the logout button and waits for the login page to appear,
 * confirming the user has been logged out.
 *
 * Usage:
 *   browser.auth.logout();
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = class LogoutCommand {
  async command(logoutSelector = '#logout-button') {
    await this.api.waitForElementVisible(logoutSelector);
    await this.api.click(logoutSelector);
    await this.api.waitForElementVisible('#username');
  }
};
