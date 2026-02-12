# Nightwatch.js Custom Commands and Assertions

> Extend Nightwatch.js with reusable custom commands and assertions to eliminate repetitive test code and build a domain-specific testing vocabulary.

## Overview

### What is this?

A reference implementation showing how to extend [Nightwatch.js](https://nightwatchjs.org/) with **custom commands** (reusable action sequences) and **custom assertions** (domain-specific validation logic). Custom commands appear directly on the `browser` object and chain with built-in commands. Custom assertions integrate with `browser.assert` and `browser.verify`.

### Why use this?

When your test suite grows, you'll notice the same multi-step interactions appearing in many test files — login flows, form fills, element waits followed by clicks, attribute checks. Copy-pasting these sequences is fragile and hard to maintain. Custom commands and assertions let you:

- **Encapsulate** repeated patterns into single, named operations
- **Namespace** commands by domain (e.g. `browser.auth.login()`, `browser.cart.addToCart()`)
- **Standardize** assertion logic so every test validates the same way
- **Reduce** test file size and improve readability

### When to use this?

Use this pattern when:

- A multi-step interaction appears in **3+ test files**
- Your team needs a **shared vocabulary** for testing a specific application domain
- You want to **enforce consistent waits and checks** across the test suite
- Tests are becoming **hard to read** because of low-level Selenium operations

**Example use cases:**
- Login/logout flows that every authenticated test needs
- E-commerce actions (add to cart, checkout, apply coupon)
- Form validation patterns (fill field, check error messages)
- Custom attribute or state checks specific to your app

---

## Quick Start

### Prerequisites

- Node.js 18.20.5+
- Chrome or Firefox browser installed

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-nightwatchjs-nightwatch-custom-commands-and-assertions.git
cd workflow-nightwatchjs-nightwatch-custom-commands-and-assertions
npm install
```

### Basic Usage

```bash
# Run all tests (headless Chrome by default)
npm test

# Run a specific example
npx nightwatch examples/searchWorkflow.js --config config/nightwatch.conf.js

# Run with headed Chrome
npm run test:chrome
```

---

## Project Structure

```
workflow-nightwatchjs-nightwatch-custom-commands-and-assertions/
├── README.md
├── package.json
├── .gitignore
├── config/
│   └── nightwatch.conf.js          # Nightwatch configuration with extension paths
├── custom-commands/                 # Custom command modules
│   ├── strictClick.js               # Wait + click (object style)
│   ├── fillField.js                 # Clear + type (object style)
│   ├── waitAndClick.js              # Async wait + click (class style)
│   ├── auth/                        # Namespaced: browser.auth.*
│   │   ├── login.js                 # browser.auth.login(user, pass)
│   │   └── logout.js                # browser.auth.logout()
│   └── cart/                        # Namespaced: browser.cart.*
│       └── addToCart.js             # browser.cart.addToCart(selector)
├── custom-assertions/               # Custom assertion modules
│   ├── hasAttribute.js              # browser.assert.hasAttribute(sel, attr, val)
│   ├── elementCount.js              # browser.assert.elementCount(sel, n)
│   └── textContainsIgnoreCase.js    # browser.assert.textContainsIgnoreCase(sel, text)
├── tests/                           # Test suites using the extensions
│   ├── customCommandsTest.js        # Exercises custom commands
│   ├── customAssertionsTest.js      # Exercises custom assertions
│   └── namespacedCommandsTest.js    # Verifies namespaced command registration
└── examples/
    └── searchWorkflow.js            # Complete workflow example
```

**Why this structure?** Nightwatch auto-discovers extensions by scanning the directories listed in `custom_commands_path` and `custom_assertions_path`. Subdirectories become namespaces. This layout mirrors real-world projects where commands and assertions grow alongside the application.

---

## Configuration

The key configuration is in `config/nightwatch.conf.js`. The two critical settings are:

```javascript
custom_commands_path: ['custom-commands'],
custom_assertions_path: ['custom-assertions'],
```

### Key Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `custom_commands_path` | Directory(s) containing custom command modules | `[]` |
| `custom_assertions_path` | Directory(s) containing custom assertion modules | `[]` |
| `waitForConditionTimeout` | Global timeout for `waitFor*` commands (ms) | `10000` |
| `retryAssertionTimeout` | How long assertions retry before failing (ms) | `5000` |

---

## Detailed Usage

### Step 1: Configure Extension Paths

In your `nightwatch.conf.js`, point to the directories that contain your custom extensions:

```javascript
module.exports = {
  custom_commands_path: ['custom-commands'],
  custom_assertions_path: ['custom-assertions'],
  // ... other config
};
```

Multiple directories are supported as an array. Paths are relative to the project root.

### Step 2: Create Custom Commands

**Object style** — best for simple, synchronous command chains:

```javascript
// custom-commands/strictClick.js
module.exports = {
  command: function (selector) {
    return this.waitForElementVisible(selector)
      .click(selector);
  }
};
```

**Class style** — best for async operations:

```javascript
// custom-commands/waitAndClick.js
module.exports = class WaitAndClick {
  async command(selector, timeout = 10000) {
    await this.api.waitForElementPresent(selector, timeout);
    await this.api.waitForElementVisible(selector, timeout);
    await this.api.click(selector);
  }
};
```

The filename becomes the command name: `strictClick.js` → `browser.strictClick()`.

### Step 3: Create Custom Assertions

Assertion modules export an `assertion` function with `expected()`, `pass()`, `value()`, and `command()` methods:

```javascript
// custom-assertions/hasAttribute.js
exports.assertion = function (selector, attribute, expected, msg) {
  this.message = msg || `Testing if ${attribute} of <${selector}> equals "${expected}".`;

  this.expected = function () { return expected; };

  this.pass = function (value) { return value === expected; };

  this.value = function (result) { return result.value; };

  this.command = function (callback) {
    return this.api.getAttribute(selector, attribute, callback);
  };
};
```

The filename becomes the assertion name: `hasAttribute.js` → `browser.assert.hasAttribute()`.

### Step 4: Implement Namespaced Commands

Place command files inside subdirectories to create namespaces:

```
custom-commands/
├── auth/
│   ├── login.js      → browser.auth.login()
│   └── logout.js     → browser.auth.logout()
└── cart/
    └── addToCart.js   → browser.cart.addToCart()
```

Deeper nesting creates deeper namespaces. This prevents name collisions in large projects.

### Step 5: Use Extensions in Tests

Custom commands and assertions are available globally — no `require` needed:

```javascript
describe('Checkout flow', function () {
  it('should log in and add item to cart', function (browser) {
    browser
      .auth.login('user@example.com', 's3cret')
      .strictClick('.product:first-child .add-btn')
      .assert.elementCount('.cart-item', 1);
  });
});
```

### Advanced Options

```bash
# Run tests in Firefox
npm run test:firefox

# Run a single test file
npx nightwatch tests/customCommandsTest.js --config config/nightwatch.conf.js

# Run with verbose output
npx nightwatch tests/ --config config/nightwatch.conf.js --verbose
```

---

## Development

### Adding a New Custom Command

1. Create a `.js` file in `custom-commands/` (or a subdirectory for namespacing)
2. Export an object with a `command` method, or an ES6 class with an async `command` method
3. Use it in tests as `browser.yourCommandName()`

### Adding a New Custom Assertion

1. Create a `.js` file in `custom-assertions/`
2. Export `exports.assertion = function(...) {}` with `expected`, `pass`, `value`, and `command` methods
3. Use it in tests as `browser.assert.yourAssertionName()`

### Running Tests

```bash
npm test
```

---

## References

- [Nightwatch.js Documentation — Custom Commands](https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html)
- [Nightwatch.js Documentation — Custom Assertions](https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-assertions.html)
- [Nightwatch.js GitHub Repository](https://github.com/nightwatchjs/nightwatch)
- [Nightwatch.js Configuration Reference](https://nightwatchjs.org/guide/configuration/nightwatch-configuration-file.html)

---

## License

MIT
