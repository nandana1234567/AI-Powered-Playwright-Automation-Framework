
# AI-Powered E-Commerce Test Automation Framework

An end-to-end test automation framework built using **Playwright, TypeScript, AI Agents, Playwright MCP, Jira Integration and GitHub Actions CI/CD**.

Automates UI workflows, API testing, checkout scenarios and automated bug reporting using Jira.

## Project Overview

This framework automates the testing of an e-commerce application using SauceDemo.

It includes reusable Page Object Model architecture, API validation, test fixtures, AI-assisted test generation, browser automation through MCP, Jira bug reporting and continuous integration.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright API Testing
- Playwright AI Agents
- Playwright MCP
- Jira REST API
- GitHub Actions
- Git and GitHub

## Key Features

### 1. UI Automation
- Login and logout testing
- Product validation
- Product sorting
- Add to cart and remove from cart
- Checkout workflow
- Form validation

### 2. Page Object Model
- Reusable page classes
- Centralized locators
- Maintainable test architecture

### 3. API Testing
- GET requests
- POST requests
- PUT requests
- DELETE requests
- API response validation

### 4. Jira Integration
- Automated Jira bug creation
- Jira REST API integration
- Test case and error details in bug reports
- Custom Playwright reporter

### 5. AI-Powered Testing
- Playwright Planner Agent
- Playwright Generator Agent
- Playwright Healer Agent
- AI-assisted test planning and generation

### 6. Playwright MCP
- Browser navigation
- Browser snapshots
- Element identification
- Browser interaction using MCP tools

### 7. CI/CD Integration
- GitHub Actions workflow
- Automated test execution on push and pull requests
- HTML test report artifact upload


## Framework Architecture

```mermaid
flowchart TD
    A["Playwright Test Suite<br/>TypeScript"] --> B["Test Execution Layer"]

    B --> C["UI Automation - POM"]
    B --> D["API Testing"]
    B --> E["AI Agents"]
    B --> F["Playwright MCP"]

    C --> G["SauceDemo Application"]
    D --> H["JSONPlaceholder API"]
    E --> I["Test Planning and Generation"]
    F --> J["Browser Interaction"]

    B --> K["Jira Integration"]
    K --> L["Automated Bug Reporting"]

    B --> M["GitHub Actions CI/CD"]
    M --> N["Cross-Browser Execution"]
    M --> O["HTML Test Reports"]
```


## Project Structure

```text
playwright-ai-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── docs/
│   └── playwright-mcp-demo.md
│
├── fixtures/
│   └── test-fixtures.ts
│
├── jira/
│   ├── jira-client.ts
│   ├── create-bug.ts
│   └── test-connection.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   └── InventoryPage.ts
│
├── reporters/
│   └── jira-reporter.ts
│
├── tests/
│   ├── ai-generated/
│   ├── api.spec.ts
│   ├── login.spec.ts
│   ├── products.spec.ts
│   ├── cart-checkout.spec.ts
│   ├── fixture.spec.ts
│   ├── hooks.spec.ts
│   └── pom-login.spec.ts
│
├── test-plans/
│
├── playwright.config.ts
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/nandana1234567/AI-Powered-Playwright-Automation-Framework.git
```

Navigate into the project:

```bash
cd AI-Powered-Playwright-Automation-Framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run tests with list reporter:

```bash
npx playwright test --reporter=list
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open HTML report:

```bash
npx playwright show-report
```

TypeScript validation:

```bash
npx tsc --noEmit
```

## Jira Configuration

Create a `.env` file in the project root:

```env
JIRA_BASE_URL=your_jira_url
JIRA_EMAIL=your_jira_email
JIRA_API_TOKEN=your_jira_api_token
JIRA_PROJECT_KEY=your_project_key
```

Never commit your `.env` file or expose API tokens.

## Test Application

Application: https://www.saucedemo.com/

API: https://jsonplaceholder.typicode.com/

## CI/CD

GitHub Actions automatically executes the Playwright test suite on pushes and pull requests.

Workflow: `.github/workflows/playwright.yml`

## Test Execution Report

The framework generates an interactive Playwright HTML report after test execution.

![Playwright Test Report](docs/screenshots/playwright-test-report.png)

## Author

**Nandana T**

GitHub: https://github.com/nandana1234567

LinkedIn: https://linkedin.com/in/nandana-t-592b5126a