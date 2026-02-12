/**
 * Example: Full Search Workflow
 *
 * A complete end-to-end test that uses custom commands and assertions
 * to perform a search on Google and verify results.
 *
 * Run with:
 *   npx nightwatch examples/searchWorkflow.js --config config/nightwatch.conf.js
 */

describe('Search Workflow using Custom Extensions', function () {

  before(function (browser) {
    browser.navigateTo('https://www.google.com');
  });

  it('should fill the search field using the custom fillField command', function (browser) {
    browser.fillField('textarea[name="q"]', 'Nightwatch.js custom commands');
  });

  it('should verify the search input attribute', function (browser) {
    browser.assert.hasAttribute('textarea[name="q"]', 'name', 'q');
  });

  it('should verify page title contains Google (case-insensitive)', function (browser) {
    browser.assert.textContainsIgnoreCase('title', 'google');
  });

  after(function (browser) {
    browser.end();
  });
});
