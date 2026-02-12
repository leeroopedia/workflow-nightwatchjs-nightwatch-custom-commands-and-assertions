/**
 * Nightwatch.js Configuration
 *
 * Demonstrates how to register custom commands and assertions
 * by specifying their directory paths. Nightwatch auto-loads all
 * modules found in these directories at startup.
 *
 * @see https://nightwatchjs.org/guide/configuration/nightwatch-configuration-file.html
 */

const path = require('path');

module.exports = {
  src_folders: ['tests'],

  // ---------------------------------------------------------------
  // Custom Commands & Assertions — the core of this workflow
  // ---------------------------------------------------------------

  // Directories containing custom command modules.
  // Each .js file becomes a command on the `browser` object.
  // Subdirectories create namespaced commands (e.g. browser.auth.login).
  custom_commands_path: [
    path.join(__dirname, '..', 'custom-commands')
  ],

  // Directories containing custom assertion modules.
  // Each .js file becomes an assertion on `browser.assert` and `browser.verify`.
  custom_assertions_path: [
    path.join(__dirname, '..', 'custom-assertions')
  ],

  // ---------------------------------------------------------------
  // Global settings
  // ---------------------------------------------------------------
  globals: {
    waitForConditionTimeout: 10000,
    waitForConditionPollInterval: 500,
    retryAssertionTimeout: 5000
  },

  // ---------------------------------------------------------------
  // WebDriver / Browser configuration
  // ---------------------------------------------------------------
  webdriver: {
    start_process: true,
    server_path: ''  // Automatically resolved by chromedriver package
  },

  test_settings: {
    default: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: ['--headless', '--no-sandbox', '--disable-gpu']
        }
      }
    },

    chrome: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: ['--no-sandbox']
        }
      }
    },

    firefox: {
      desiredCapabilities: {
        browserName: 'firefox',
        'moz:firefoxOptions': {
          args: ['--headless']
        }
      }
    }
  }
};
