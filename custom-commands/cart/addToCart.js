/**
 * Namespaced Custom Command: cart.addToCart
 *
 * Clicks an "Add to Cart" button for a given product and waits
 * for a confirmation indicator. Demonstrates a domain-specific
 * command under the `cart` namespace.
 *
 * Usage:
 *   browser.cart.addToCart('.product-card:first-child .add-btn');
 *
 * @see https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
 */

module.exports = class AddToCartCommand {
  async command(productButtonSelector, confirmationSelector = '.cart-confirmation') {
    await this.api.waitForElementVisible(productButtonSelector);
    await this.api.click(productButtonSelector);
    await this.api.waitForElementVisible(confirmationSelector);
  }
};
