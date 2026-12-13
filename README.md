# 🎭 RDTSAutomation2026 — Production-Grade Test Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-blue?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Node](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js)
[![CI](https://github.com/lakshmisoujanyasouji-oss/playwright-automation-exercise/actions/workflows/playwright.yml/badge.svg)](https://github.com/lakshmisoujanyasouji-oss/playwright-automation-exercise/actions/workflows/playwright.yml)
![AI](https://img.shields.io/badge/AI--Enhanced-Claude-purple?logo=anthropic)
![License](https://img.shields.io/badge/License-MIT-yellow)

📊 **Live test report:** [lakshmisoujanyasouji-oss.github.io/playwright-automation-exercise](https://lakshmisoujanyasouji-oss.github.io/playwright-automation-exercise/) — published from `main` by GitHub Actions

---

## 📌 Why This Project Exists

After 8+ years in test automation and a career break, I built this framework from scratch to demonstrate that production-grade automation skills don't go stale — they evolve.

This is not a tutorial project. It is a **real-world, multi-layer automation framework** covering UI, API, Database, and AI-powered reporting — the kind of framework you would architect and deliver in a senior role.

Target application: [AutomationExercise.com](https://automationexercise.com) — a purpose-built e-commerce practice site that mirrors real-world complexity.

---

## 🏗️ Framework Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Global Setup                            │
│     Env validation │ DB initialization │ Data seeding       │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│               Test Layer (*.spec.ts)                        │
│    UI Tests │ API Tests │ DB Tests │ Mock Tests              │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│             Page Object Model (pages/)                      │
│ BasePage │ LoginPage │ SignupPage │ CartPage │ CheckoutPage  │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│      Fixtures │ Interfaces │ Utils │ DB Layer                │
│  fixtures/index.ts │ IUser │ ApiHelper │ dbHelper            │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                  Playwright Engine                          │
│   playwright.config.ts │ Multi-reporter │ Global timeouts   │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│              AI Reporting Layer (ai/)                       │
│    aiReporter │ failureAnalyser │ reportSummariser           │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                    Global Teardown                          │
│     Test user cleanup │ DB connection close │ Run logging   │
└────────────────────────────┬────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│              CI/CD Pipeline (GitHub Actions)                │
│      HTML │ JSON │ JUnit reporters │ Artifact upload        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | UI & API browser automation |
| [TypeScript](https://www.typescriptlang.org/) | Strongly-typed test design |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [SQLite + better-sqlite3](https://www.sqlite.org/) | Embedded database for DB testing |
| [Anthropic Claude](https://www.anthropic.com/) | AI-powered reporting, failure analysis & data generation |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |
| [zod](https://zod.dev/) | API response schema (contract) validation |
| [axe-core](https://github.com/dequelabs/axe-core-npm/tree/develop/packages/playwright) | Automated WCAG 2 A/AA accessibility checks |
| [dotenv](https://www.npmjs.com/package/dotenv) | Environment variable management |
| [ts-node](https://typestrong.org/ts-node/) | TypeScript execution for AI demo runner |
| [Postman](https://www.postman.com/) | API collection management & manual testing |

---

## 🎯 Key Features

- ✅ **Page Object Model (POM)** with shared `BasePage` — OOP inheritance pattern
- ✅ **Playwright Fixtures** — Dependency injection for page objects, the API client and auto-created test users
- ✅ **Global Setup & Teardown** — Env validation, DB seeding, auto cleanup
- ✅ **API Helper Class** — Typed HTTP wrapper with domain-specific methods
- ✅ **UI Testing** — Auth, Products, Cart, Checkout flows (15 tests)
- ✅ **API Testing** — All 14 documented AutomationExercise APIs, incl. full account create → read → update → delete chain (15 tests)
- ✅ **Schema Validation** — zod contracts for every API response, plus response-time limits
- ✅ **API + UI Hybrid Testing** — Users created/deleted via API, verified through the UI
- ✅ **API Mock Testing** — Route interception using Playwright's built-in network mocking
- ✅ **Database Testing** — SQLite CRUD validation (10 tests)
- ✅ **AI Executive Summary** — Post-run AI report via `onEnd()` hook
- ✅ **AI Failure Analysis** — Root cause analysis per failed test
- ✅ **AI Test Case Generator** — Structured JSON + TXT from page descriptions
- ✅ **AI Test Data Generator** — Users, products, addresses & bulk data
- ✅ **Data-Driven Testing** — JSON fixtures + dynamic `userFactory`
- ✅ **TypeScript Interfaces** — Type-safe test data contracts
- ✅ **Multi-Reporter Setup** — HTML, JSON, JUnit, AI reporter
- ✅ **CI/CD Pipeline** — GitHub Actions on every push/PR, running on a self-hosted Windows runner
- ✅ **Retry, Trace, Screenshot & Video** on failure
- ✅ **Log In Once per Worker** — worker-scoped account + `storageState`; no UI login per test
- ✅ **Parallel Execution** — isolated accounts and carts make every test independent
- ✅ **Cross-Browser & Mobile** — Chromium (full), Firefox, WebKit and Pixel 7 (smoke)
- ✅ **Visual Regression** — `toHaveScreenshot` baselines for stable UI regions
- ✅ **Accessibility Testing** — axe-core scans of 5 key pages with a known-issues budget
- ✅ **Network Mocking** — intercepting the real add-to-cart call, simulating a 500 failure, ad blocking
- ✅ **Live HTML Report** — published to GitHub Pages on every push to `main`
- ✅ **Environment-Based Configuration** — `.env` driven credentials & config

---

## 📁 Project Structure

```
RDTSAutomation2026/
├── .github/
│   └── workflows/
│       └── playwright.yml           # CI/CD pipeline
│
├── ai/                              # AI-powered testing & reporting layer
│   ├── aiHelper.ts                  # Claude API wrapper
│   ├── aiReporter.ts                # Custom Playwright reporter
│   ├── failureAnalyser.ts           # AI root cause analysis per failure
│   ├── reportSummariser.ts          # AI executive summary generation
│   ├── testAI.ts                    # AI demo runner
│   ├── testCaseGenerator.ts         # AI test case generation
│   ├── testDataGenerator.ts         # AI test data generation
│   └── index.ts                     # Barrel exports
│
├── db/
│   ├── dbHelper.ts                  # SQLite connection, interfaces & CRUD helpers
│   └── testdata.db                  # SQLite test database
│
├── docs/
│   ├── ci-pipeline-green.png        # CI evidence screenshot
│   ├── framework-architecture.md    # Architecture documentation
│   ├── playwright-report.png        # Sample report screenshot
│   └── test-strategy.md             # Test strategy document
│
├── fixtures/
│   ├── index.ts                     # Page, auth, API (`api`) and `testUser` fixtures
│   ├── products.json                # Product search terms (data-driven)
│   └── userFactory.ts               # Dynamic user data generator
│
├── interfaces/
│   └── IUser.ts                     # TypeScript interface for user data
│
├── pages/                           # Page Object Models
│   ├── BasePage.ts                  # Shared base class — OOP inheritance
│   ├── loginPage.ts
│   ├── signupPage.ts
│   ├── accountPage.ts
│   ├── productsPage.ts
│   ├── cartPage.ts
│   └── checkoutPage.ts
│
├── postman/                         # Postman collection files
│
├── schemas/
│   └── apiSchemas.ts                # zod response schemas + expectSchema() helper
│
├── tests/
│   ├── a11y/
│   │   └── accessibility.spec.ts    # axe-core WCAG scans
│   ├── api/
│   │   ├── api.spec.ts              # REST API test cases
│   │   └── apiMock.spec.ts          # Mocked API scenarios
│   ├── auth/
│   │   ├── login-with-fixtures.spec.ts
│   │   ├── logout.spec.ts
│   │   └── signup.spec.ts
│   ├── cart/
│   │   └── Cart with fixtures.spec.ts  # Cart test cases
│   ├── checkout/
│   │   └── checkout.spec.ts         # Checkout & order test cases
│   ├── db/
│   │   └── db.spec.ts               # Database test cases
│   ├── hybrid/
│   │   └── apiUi.spec.ts            # API setup + UI verification
│   ├── products/
│   │   └── products.spec.ts
│   └── visual/
│       ├── visual.spec.ts           # Visual regression tests
│       └── visual.spec.ts-snapshots/  # Baseline images (per browser + OS)
│
├── utils/                           # Shared helper utilities
│   ├── apiHelper.ts                 # Typed HTTP wrapper class
│   ├── dateHelper.ts                # Date formatting helpers
│   ├── urlHelper.ts                 # URL assertion helpers
│   ├── waitHelper.ts                # Custom wait utilities
│   └── index.ts                     # Barrel exports
│
├── test-results/                    # Auto-generated after every run
│   ├── ai-summary.json              # AI Executive Summary
│   └── results.json                 # Machine-readable test results
│
├── global-setup.ts                  # Runs once before all tests
├── global-teardown.ts               # Runs once after all tests
├── .env.example                     # Environment variable template
├── playwright.config.ts             # Playwright configuration
├── tsconfig.json
├── LICENSE
└── README.md
```

---

## 🤖 AI Integration Layer

This framework includes a custom AI-powered reporting and analysis layer — powered by **Anthropic Claude** (`claude-sonnet-4-5`).

| Module | Purpose | Status |
|---|---|---|
| `aiHelper.ts` | Claude API wrapper with configurable token limits | ✅ |
| `aiReporter.ts` | Custom reporter — hooks into `onEnd()` and `onTestEnd()` | ✅ |
| `failureAnalyser.ts` | AI root cause analysis per failed test | ✅ |
| `reportSummariser.ts` | Executive summary saved to `ai-summary.json` | ✅ |
| `testCaseGenerator.ts` | Generates structured JSON + readable TXT test cases | ✅ |
| `testDataGenerator.ts` | Generates users, products, addresses & bulk data | ✅ |
| `index.ts` | Barrel exports for all functions and interfaces | ✅ |

**AI Executive Summary** — generated after every test run:

```
🤖 AI EXECUTIVE TEST SUMMARY
============================================================
Overall Status : PASSED
Passed         : 32/32
Risk Level     : Low

Summary:
All 32 test cases executed successfully with a 100% pass rate.
System is stable and ready for deployment.

Key Findings:
  → Perfect test execution with zero failures across all 32 scenarios
  → No critical, major, or minor defects identified
  → System functionality meets all acceptance criteria

Recommendations:
  → Proceed with deployment to production environment
============================================================
```

**AI Failure Analysis** — triggered automatically per failed test:

```
🤖 AI Failure Analysis
──────────────────────────────────────────────────
Test: TC001 - Login with valid credentials
📍 Root Cause    : Login redirect did not complete within timeout
🔧 Suggested Fix : Increase waitForURL timeout or add explicit wait
⚠️  Priority      : High
──────────────────────────────────────────────────
```

**AI Test Case Generator** — saves to `test-results/`:

```
ai-testcases-login-page.json    ← structured, programmatically usable
ai-testcases-login-page.txt     ← human readable
```

**AI Test Data Generator:**

```typescript
const user    = await generateTestUser('New registration for e-commerce');
const product = await generateTestProduct('Women clothing search');
const address = await generateTestAddress('US checkout flow');
const users   = await generateBulkUsers(5, 'Load testing scenario');
```

---

## 🧪 Test Coverage — 54 Tests, 63 Runs

| Project | What runs | Runs |
|---|---|---|
| `api-db` | API + DB tests (no browser) | 25 |
| `chromium` | All UI, mock, hybrid, visual and accessibility tests | 29 |
| `firefox` / `webkit` / `mobile-chrome` | `@smoke` UI tests, excluding `@destructive` | 3 each |

### ✅ UI Tests (15)

| # | Test Case | Module | Status |
|---|---|---|---|
| TC001 | Login with valid credentials | Auth | ✅ |
| TC002 | Login with invalid credentials | Auth | ✅ |
| TC003 | Register new user, delete & verify deletion | Auth | ✅ |
| TC004 | Logout successfully | Auth | ✅ |
| TC005 | Search for a product (data-driven x3) | Products | ✅ |
| TC007 | Add product to cart and verify | Cart | ✅ |
| TC008 | Verify cart displays added product details | Cart | ✅ |
| TC009 | Remove product from cart and verify empty | Cart | ✅ |
| TC010 | Verify checkout button visible with items | Cart | ✅ |
| TC011 | Verify checkout page displays address & order | Checkout | ✅ |
| TC012 | Place order successfully with valid payment (`@destructive`) | Checkout | ✅ |
| TC013 | Verify order comment field accepts input | Checkout | ✅ |
| TC014 | Verify place order button visible | Checkout | ✅ |

### 🔌 API & Mock Tests (18)

| # | Test Case | Module | Status |
|---|---|---|---|
| TC-API001 | GET All Products List | API | ✅ |
| TC-API002 | POST All Products List (405 validation) | API | ✅ |
| TC-API003 | POST Search Product | API | ✅ |
| TC-API004 | POST Verify Login — valid credentials | API | ✅ |
| TC-API005 | POST Verify Login — invalid credentials | API | ✅ |
| TC-API006 | DELETE Verify Login (405 validation) | API | ✅ |
| TC-API007 | GET All Brands List (schema validated) | API | ✅ |
| TC-API008 | PUT All Brands List (405 validation) | API | ✅ |
| TC-API009 | POST Search Product without parameter (400) | API — data-driven | ✅ |
| TC-API010 | POST Verify Login without email (400) | API — data-driven | ✅ |
| TC-API011 | POST Create Account + duplicate email rejected | API | ✅ |
| TC-API012 | GET User Detail By Email matches created account | API | ✅ |
| TC-API013 | PUT Update Account persists changes | API | ✅ |
| TC-API014 | DELETE Account — user no longer found or able to log in | API | ✅ |
| TC-API015 | POST Verify Login — real user, wrong password (404) | API | ✅ |
| TC-MOCK001 | Add to cart sends the expected `/add_to_cart/<id>` request | API Mock | ✅ |
| TC-MOCK002 | Add-to-cart API returns 500 → cart stays empty | API Mock | ✅ |
| TC-MOCK003 | Mocked products API response is served to the browser | API Mock | ✅ |

### 🔀 API + UI Hybrid Tests (2)

| # | Test Case | Module | Status |
|---|---|---|---|
| TC-HYB001 | User created via API logs in through the UI | Hybrid | ✅ |
| TC-HYB002 | User deleted via API cannot log in through the UI | Hybrid | ✅ |

### 👁️ Visual Regression Tests (4)

| # | Test Case | Module | Status |
|---|---|---|---|
| TC-VIS001 | Login form matches baseline | Visual | ✅ |
| TC-VIS002 | Signup form matches baseline | Visual | ✅ |
| TC-VIS003 | Header navigation matches baseline | Visual | ✅ |
| TC-VIS004 | Brands sidebar matches baseline | Visual | ✅ |

### ♿ Accessibility Tests (5)

axe-core scans Home, Login/Signup, Products, Cart and Contact Us against WCAG 2 A/AA (TC-A11Y001–005). Known site defects (`button-name`, `color-contrast`, `link-name`, `label`) are listed in the spec; any **new** serious or critical violation fails the test, and the full axe report is attached to each test in the HTML report.

### 🗄️ Database Tests (10)

| # | Test Case | Module | Status |
|---|---|---|---|
| TC-DB001 | Database contains seeded products | DB | ✅ |
| TC-DB002 | Verify specific product data integrity | DB | ✅ |
| TC-DB003 | Verify all products have valid categories | DB | ✅ |
| TC-DB004 | Query products by category | DB | ✅ |
| TC-DB005 | Query product by ID | DB | ✅ |
| TC-DB006 | Non-existent product returns undefined | DB | ✅ |
| TC-DB007 | Insert user and verify record in DB | DB | ✅ |
| TC-DB008 | Delete user and verify removed from DB | DB | ✅ |
| TC-DB009 | Non-existent user returns false | DB | ✅ |
| TC-DB010 | Duplicate email handled gracefully | DB | ✅ |

---

## 🏗️ Design Patterns & Engineering Decisions

### 1. Playwright Fixtures — Dependency Injection

All page objects are defined once and auto-injected into any test:

```typescript
// fixtures/index.ts — define once
export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    // authenticated fixture — handles login automatically
    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        await use(loginPage);
    }
});

// In tests — clean, no boilerplate
test('add to cart', async ({ cartPage, productsPage }) => {
    await productsPage.addFirstProductToCart();
    await cartPage.expectCartHasItems();
});
```

**API fixtures** — `api` injects a typed `ApiHelper`; `testUser` creates a fresh account through the API before the test and deletes it afterwards, so every test is isolated and leaves no data behind:

```typescript
testUser: async ({ api }, use) => {
    const user = buildUser() as RegisteredUser;
    const created = await api.createAccount(user);
    expect(created.body.responseCode).toBe(201);
    await use(user);                                   // test runs here
    await api.deleteAccount(user.email, user.password); // teardown
},
```

### 2. BasePage Pattern — OOP Inheritance

All page classes extend `BasePage` — demonstrating all 4 OOP principles:

| Principle | Implementation |
|---|---|
| **Inheritance** | `LoginPage extends BasePage` |
| **Encapsulation** | Locators are `readonly` — private to each page |
| **Abstraction** | Tests call `login()` without knowing HOW it works |
| **Polymorphism** | Each page overrides `goto()` with its own path |

```typescript
// pages/BasePage.ts — parent class
export class BasePage {
    constructor(protected page: Page) {}
    async goto(path: string): Promise<void> { ... }
    async waitForPageLoad(): Promise<void> { ... }
    async takeScreenshot(name: string): Promise<void> { ... }
}

// pages/loginPage.ts — child class
export class LoginPage extends BasePage {
    constructor(page: Page) { super(page); }
    async goto(): Promise<void> { await super.goto('/login'); }
    async login(email: string, password: string): Promise<void> { ... }
}
```

### 3. API Helper Class — Typed HTTP Wrapper

```typescript
// utils/apiHelper.ts
export class ApiHelper {
    async getAllProducts(): Promise<ApiResponse<ProductsResponse>> { ... }
    async verifyLogin(email: string, password: string): Promise<ApiResponse<LoginResponse>> { ... }
    async searchProduct(term: string): Promise<ApiResponse<ProductsResponse>> { ... }
}

// In tests — clean, typed, no noise (api comes from a fixture)
test('TC-API001', async ({ api }) => {
    const response = await api.getAllProducts();
    expectSchema(ProductsListSchema, response.body);
    expect(response.durationMs).toBeLessThan(MAX_RESPONSE_MS);
});
```

### 4. Global Setup & Teardown

```
// global-setup.ts — runs ONCE before all tests
✅ Verify TEST_EMAIL, TEST_PASSWORD, CLAUDE_API_KEY exist
✅ Initialize SQLite database and seed test data
✅ Log test run start time & environment info

// global-teardown.ts — runs ONCE after all tests
✅ Clean up test users from database automatically
✅ Close database connection properly
✅ Log test run completion time
```

### 5. Data-Driven Testing

```typescript
// fixtures/products.json → { "searchTerms": ["Top", "Dress", "Jeans"] }

searchData.searchTerms.forEach(term => {
    test(`TC005 - Search for product: ${term}`, async ({ productsPage }) => {
        await productsPage.searchProduct(term);
        await productsPage.expectResultsVisible(term);
    });
});
```

### 6. Log In Once per Worker (storageState)

Each parallel worker creates its own account through the API, logs in once and saves the session. Logged-in tests (`authTest`) restore that session instead of logging in through the UI, and empty the cart first:

```typescript
workerStorageState: [async ({ browser, workerUser }, use, workerInfo) => {
    // log in once in a fresh context, save cookies to playwright/.auth/worker-N.json
}, { scope: 'worker' }],

export const authTest = test.extend({
    storageState: ({ workerStorageState }, use) => use(workerStorageState),
});
```

Tests that end the session (logout) keep using the UI-login `authenticatedPage` fixture so they never invalidate a shared session.

### 7. Schema (Contract) Validation

Every API response is checked against a zod schema in `schemas/apiSchemas.ts`. A missing field or a changed type fails the test even when the status code is still 200:

```typescript
export const BrandsListSchema = z.object({
    responseCode: z.literal(200),
    brands: z.array(z.object({ id: z.number(), brand: z.string().min(1) })).min(1),
});

expectSchema(BrandsListSchema, response.body); // readable error per failing field
```

### 8. API + UI Hybrid Tests

Test data is created through the API (fast and reliable) and the behaviour is verified through the UI:

```typescript
test('TC-HYB001', async ({ testUser, loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await expect(page.getByText(`Logged in as ${testUser.name}`)).toBeVisible();
});
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js `v18+`
- npm `v9+`
- Git
- Anthropic Claude API Key (for AI features)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/lakshmisoujanyasouji-oss/playwright-automation-exercise.git
cd playwright-automation-exercise

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Set up environment variables
cp .env.example .env
# Edit .env with your credentials
```

### `.env.example`
```
TEST_EMAIL=your_test_email@example.com
TEST_PASSWORD=your_test_password
CLAUDE_API_KEY=your_claude_api_key
```

---

## ▶️ Running Tests

```bash
# Run all tests
npm test

# Run by module
npm run test:ui
npm run test:api
npm run test:hybrid
npm run test:mock
npm run test:visual          # update baselines: npm run test:visual:update
npm run test:a11y
npm run test:cross-browser   # Firefox, WebKit, mobile Chrome
npm run test:safe            # everything except @destructive (e.g. placing a real order)
npm run test:db

# Run by tags
npm run test:smoke
npm run test:regression

# Run AI demo
npm run test:ai

# Run in debug mode
npm run test:debug

# View HTML report
npm run report
```

---

## 📊 Reporting

This framework uses a **multi-reporter setup**:

| Reporter | Output | Runs | Purpose |
|---|---|---|---|
| `html` | `playwright-report/index.html` | Local + CI | Interactive visual report with trace viewer |
| `list` | Console | Local | Live progress while tests run |
| `json` | `test-results/results.json` | Local + CI | Machine-readable results |
| `junit` | `test-results/junit-report.xml` | CI | CI tool integration |
| `github` | GitHub PR annotations | CI | CI failure visibility |
| `ai` | `test-results/ai-summary.json` | Local + CI | AI Executive Summary + per-failure root cause |

**What the HTML report shows**
- Pass / fail / flaky status and duration for every test, filterable by tag (`@smoke`, `@api`, `@hybrid` …)
- Each test's steps, assertions and console output
- On failure: screenshot, video and (on retry) a full Playwright trace — open it with `npx playwright show-trace <trace.zip>`
- In CI the report is uploaded as the `playwright-report` build artifact (kept 30 days)

```bash
# View interactive HTML report
npm run report

# View JSON results
npm run report:json
```

---

## 🔄 CI/CD — GitHub Actions on a Self-Hosted Runner

Tests run automatically on every `push` and `pull_request` to `main`, and on demand via **Run workflow**.

| Job | Runs on | What it does |
|---|---|---|
| `test` | Self-hosted Windows runner (`rdts-laptop`, labels `self-hosted, Windows, X64, rdts`) | Node 24, `npm ci`, installs browsers, runs all 63 project runs, uploads the `playwright-report` artifact |
| `publish-report` | GitHub-hosted `ubuntu-24.04` | On `main` only: deploys the HTML report to [GitHub Pages](https://lakshmisoujanyasouji-oss.github.io/playwright-automation-exercise/) |

**Why a self-hosted runner?** automationexercise.com returns **403 Forbidden** to GitHub-hosted runner IPs, so pages and API calls come back empty there. Running the `test` job on the maintainer's machine gives a real, full-suite result.

**Trade-offs and safeguards**
- The runner machine must be powered on and logged in; until then, jobs wait in the queue.
- Pull requests from forks never run on the self-hosted runner (job-level `if` guard), so untrusted code can't execute on the machine.
- Visual baselines are Windows (`*-chromium-win32.png`), which matches the runner, so visual tests run in CI.
- Node is pinned to 24 because `better-sqlite3` has no prebuilt binary for newer versions.

```yaml
jobs:
  test:
    if: ${{ github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository }}
    timeout-minutes: 60
    runs-on: [self-hosted, Windows, X64, rdts]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30

  publish-report:
    needs: test
    runs-on: ubuntu-24.04
    # download-artifact → configure-pages → upload-pages-artifact → deploy-pages
```

**Setting up the runner** (one-time): repo **Settings → Actions → Runners → New self-hosted runner**, choose Windows x64, follow the download/`config.cmd` steps, and add the label `rdts`. Start it with `run.cmd` (or a Startup-folder script to start it at log-in).

---

## 📊 Sample Test Report

![Playwright Report](docs/playwright-report.png)

The HTML report includes execution summary, screenshots on failure, trace viewer, and video recordings.

---

## 🗺️ Roadmap

- [x] AI Executive Summary & Failure Analysis
- [x] AI Test Case Generator (structured JSON output)
- [x] AI Test Data Generator (user, product, address, bulk)
- [x] Database testing layer (SQLite, 10 test cases)
- [x] Cart & Checkout UI test coverage
- [x] Playwright Fixtures — dependency injection
- [x] API Helper Class — typed HTTP wrapper
- [x] Global Setup & Teardown
- [x] Multi-reporter setup (HTML, JSON, JUnit, AI)
- [x] utils/index.ts & ai/index.ts barrel exports
- [x] API & test-user fixtures with automatic cleanup
- [x] Full API coverage (all 14 documented endpoints) with schema validation
- [x] API + UI hybrid tests
- [x] Visual regression testing
- [x] Accessibility testing (axe-core)
- [x] Cross-browser + mobile projects, parallel workers
- [x] Log in once per worker (storageState)
- [x] HTML report published to GitHub Pages
- [x] Self-hosted Windows CI runner (full suite + visual tests in CI)

---

## 🤝 Contributing

This is a personal portfolio project, but feedback and suggestions are welcome. Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

**Lakshmi Soujanya Sanka**
Senior Test Automation Engineer | Playwright • TypeScript • AI-Enhanced Testing

- 🔗 LinkedIn: [linkedin.com/in/lakshmisoujanya](https://www.linkedin.com/in/lakshmisoujanya/)
- 🐙 GitHub: [github.com/lakshmisoujanyasouji-oss](https://github.com/lakshmisoujanyasouji-oss)
- 📍 Singapore

---

> ⭐ If you find this project useful, give it a star on GitHub!