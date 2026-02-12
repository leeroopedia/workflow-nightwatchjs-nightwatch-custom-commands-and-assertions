/**
 * Test: Custom Assertions
 *
 * Demonstrates using custom assertions (hasAttribute, elementCount,
 * textContainsIgnoreCase) inside test cases.
 */

describe('Custom Assertions Demo', function () {

  before(function (browser) {
    browser.navigateTo('https://www.google.com');
  });

  it('should verify an element attribute with hasAttribute', function (browser) {
    // hasAttribute checks that a DOM attribute matches an expected value
    browser.assert.hasAttribute('textarea[name="q"]', 'name', 'q');
  });

  it('should verify text content with textContainsIgnoreCase', function (browser) {
    // textContainsIgnoreCase performs a case-insensitive text check
    browser.assert.textContainsIgnoreCase('title', 'google');
  });

  after(function (browser) {
    browser.end();
  });
});
