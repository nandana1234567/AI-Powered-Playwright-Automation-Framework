# Playwright MCP SauceDemo Demonstration

This document records a successful browser automation demonstration using Playwright MCP and the SauceDemo application.

## MCP Server Configuration

The demonstration used the Playwright MCP package:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp"]
    }
  }
}
```

## Tools Used

- `browser_navigate`
- `browser_snapshot`
- `fill_form`
- `browser_click`
- `browser_snapshot` for post-login verification

## Demonstration Workflow

1. Opened `https://www.saucedemo.com/` using `browser_navigate`.
2. Used `browser_snapshot` to inspect the page DOM and accessibility tree.
3. Identified the login elements:
   - Username textbox: `page.getByRole('textbox', { name: 'Username' })`
   - Password textbox: `page.getByRole('textbox', { name: 'Password' })`
   - Login button: `page.getByRole('button', { name: 'Login' })`
   - Test attribute alternatives:
     - Username: `page.locator('[data-test="username"]')`
     - Password: `page.locator('[data-test="password"]')`
     - Login: `page.locator('[data-test="login-button"]')`
4. Filled the Username field with `standard_user`.
5. Filled the Password field with `secret_sauce`.
6. Clicked the Login button.
7. Used `browser_snapshot` again to inspect the inventory page.

## Expected and Demonstrated Results

- The browser navigated to `https://www.saucedemo.com/inventory.html` after successful login.
- The page title remained `Swag Labs`.
- The `Products` heading was visible.
- Six products were displayed:
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
  - Sauce Labs Bolt T-Shirt
  - Sauce Labs Fleece Jacket
  - Sauce Labs Onesie
  - Test.allTheThings() T-Shirt (Red)
- Product sorting and an empty cart control were also available.

## Conclusion

The Playwright MCP demonstration successfully navigated to SauceDemo, inspected the login page through its accessibility snapshot, submitted valid credentials with accessible locators, and verified the resulting Products page.
