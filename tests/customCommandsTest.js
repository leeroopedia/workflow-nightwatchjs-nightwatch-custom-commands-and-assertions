/**
 * Test: Custom Commands
 *
 * Demonstrates using custom commands (strictClick, fillField,
 * waitAndClick) and namespaced commands (auth.login) in a test suite.
 */

describe('Custom Commands Demo', function () {

  before(function (browser) {
    browser.navigateTo('https://www.google.com');
  });

  it('should use strictClick to safely click an element', function (browser) {
    // strictClick waits for the element to be visible before clicking
    browser.strictClick('textarea[name="q"]');
  });

  it('should use fillField to clear and type into an input', function (browser) {
    // fillField clears any existing value, then types
    browser.fillField('textarea[name="q"]', 'nightwatch custom commands');
  });

  it('should use waitAndClick with a custom timeout', function (browser) {
    // waitAndClick is a class-based command with an optional timeout
    browser.waitAndClick('textarea[name="q"]', 5000);
  });

  after(function (browser) {
    browser.end();
  });
});
