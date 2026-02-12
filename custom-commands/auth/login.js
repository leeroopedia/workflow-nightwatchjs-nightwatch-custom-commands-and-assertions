/**
 * Namespaced Custom Command: auth.login
 *
 * Encapsulates a full login flow — navigates to the login page,
 * fills in credentials, and submits the form. Because this file
 * lives under the `auth/` subdirectory, it is accessed as:
 *
 *   browser.auth.login('user@example.com', 'password123');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = class LoginCommand {
  async command(username, password, loginUrl = '/login') {
    await this.api.navigateTo(loginUrl);
    await this.api.waitForElementVisible('#username');
    await this.api.clearValue('#username');
    await this.api.setValue('#username', username);
    await this.api.clearValue('#password');
    await this.api.setValue('#password', password);
    await this.api.click('#login-submit');
    await this.api.waitForElementVisible('body');
  }
};
