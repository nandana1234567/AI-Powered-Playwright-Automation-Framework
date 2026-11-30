
# Test Coverage – AI-Powered Playwright Automation Framework

## 1. Authentication Testing

| Test Scenario | Expected Result |
|---|---|
| Valid login | User navigates to inventory page |
| Invalid username | Error message is displayed |
| Invalid password | Error message is displayed |
| Locked-out user | Login is rejected with an error |
| Logout | User returns to login page |

## 2. Product Testing

| Test Scenario | Expected Result |
|---|---|
| Verify inventory products | Six products are displayed |
| Add product to cart | Cart badge updates |
| Sort price low to high | Products appear in ascending price order |
| Sort price high to low | Products appear in descending price order |

## 3. Cart and Checkout Testing

| Test Scenario | Expected Result |
|---|---|
| Open shopping cart | Selected products are displayed |
| Remove product | Product is removed from cart |
| Checkout | Checkout information page opens |
| Submit valid customer details | User proceeds to order overview |
| Submit empty details | Validation error is displayed |
| Complete purchase | Order confirmation is displayed |

## 4. API Testing

| HTTP Method | Test Scenario |
|---|---|
| GET | Retrieve user details |
| POST | Create a new user |
| PUT | Update user details |
| DELETE | Delete user details |

API validation uses JSONPlaceholder.

## 5. Cross-Browser Testing

The Playwright configuration supports:

- Chromium
- Firefox
- WebKit

## 6. Jira Integration

- Connect to Jira using REST API.
- Create bug issues programmatically.
- Include test case name and error details.
- Integrate Jira bug reporting with a custom Playwright reporter.
- Skip credential-dependent Jira tests in CI.

## 7. AI-Powered Testing

- Planner Agent: Creates test plans.
- Generator Agent: Generates test scenarios.
- Healer Agent: Helps repair failing tests.

## 8. Browser Automation with MCP

- Navigate to the application.
- Inspect browser snapshots.
- Identify interactive elements.
- Perform browser actions using Playwright MCP.

## 9. CI/CD Testing

GitHub Actions executes the automated test suite on pushes and pull requests.

Repository: https://github.com/nandana1234567/AI-Powered-Playwright-Automation-Framework
