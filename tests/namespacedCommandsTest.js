/**
 * Test: Namespaced Commands
 *
 * Verifies that namespaced custom commands (auth.login, auth.logout,
 * cart.addToCart) are properly registered on the browser object.
 * Namespacing is achieved by placing command files in subdirectories.
 */

const assert = require('assert');

describe('Namespaced Commands Demo', function () {

  it('should have auth namespace commands available', function () {
    // Commands in custom-commands/auth/ are accessible as browser.auth.*
    assert.strictEqual(typeof browser.auth.login, 'function',
      'browser.auth.login should be a function');
    assert.strictEqual(typeof browser.auth.logout, 'function',
      'browser.auth.logout should be a function');
  });

  it('should have cart namespace commands available', function () {
    // Commands in custom-commands/cart/ are accessible as browser.cart.*
    assert.strictEqual(typeof browser.cart.addToCart, 'function',
      'browser.cart.addToCart should be a function');
  });

  it('should have top-level custom commands available', function () {
    assert.strictEqual(typeof browser.strictClick, 'function',
      'browser.strictClick should be a function');
    assert.strictEqual(typeof browser.fillField, 'function',
      'browser.fillField should be a function');
    assert.strictEqual(typeof browser.waitAndClick, 'function',
      'browser.waitAndClick should be a function');
  });

  after(function (browser) {
    browser.end();
  });
});
