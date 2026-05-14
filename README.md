# Spinbet QA Test Suite

## Description

End-to-end Playwright test suite for **https://stage.spinbet.com/en-nz** covering:

1. **User Registration** — happy-path registration with post-popup handling and logout, plus validation tests for username/email/password rules, duplicate detection, and terms-checkbox enforcement.
2. **Casino Game Search** — search for Sweet Bonanza in the casino lobby, open the game, and verify it loads.

The suite uses the **Page Object Model** with a **PageManager** entry point: tests delegate all interaction to page-object methods exposed via `pm.navigateTo()`, `pm.onSignUpModal()`, `pm.onHomePage()`, and `pm.onCasinoPage()`.

---

## Technical Choices

### Playwright
- First-class TypeScript support and built-in auto-waiting.
- Native iframe locators (used by `validateGameIsRunning()`).
- True process-level parallelism.

### PageManager + Page Objects
- Tests stay declarative and read like English (`pm.onHomePage().logoutTheUser()`).
- Selectors live in one place per page — easy to update when the DOM changes.
- The `PageManager` is the single entry point — tests don't instantiate page objects directly.

### @faker-js/faker
- Generates unique usernames/emails per run so the registration test does not collide with previously registered accounts.

---

## Project Structure

```
qa-spinbet-tests/
├── page-object/
│   ├── pageManager.ts        # Entry point — exposes all page objects
│   ├── navigationPage.ts     # Header nav (Sign Up button, casino lobby link)
│   ├── signUpModal.ts        # Registration form interactions and validators
│   ├── homePage.ts           # Post-registration popups + user dropdown / logout
│   └── casinoPage.ts         # Casino lobby search + game launch
├── tests/
│   ├── registration.spec.ts  # 7 registration scenarios
│   └── casino-search.spec.ts # Sweet Bonanza search and game-open flow
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Prerequisites

- **Node.js 18+** — https://nodejs.org
- **npm 9+** — bundled with Node.js 18

---

## Installation

```bash
npm install
npx playwright install chromium
```

---

## Running Tests

```bash
# Full suite
npx playwright test

# Registration tests only
npx playwright test registration

# Casino search test only
npx playwright test casino-search

# Headed mode (browser visible)
npx playwright test --headed

# Open the HTML report
npx playwright show-report
```

Test artifacts (screenshots, videos, traces) for failed runs are written to `test-results/`.

---

## Test Cases

### Registration (`tests/registration.spec.ts`)

| # | Test Case | What it does |
|---|---|---|
| 1 | should successfully register a user | Opens sign-up modal, submits valid credentials, dismisses all welcome popups, opens user dropdown, logs out |
| 2 | should not accept usernames which are shorter than two characters | Enters `a` as username, asserts `"Username must not be less than 2 characters."` |
| 3 | should only accept vaild email format input | Enters `notanemail`, asserts email-format error |
| 4 | should not accept passwords which are shorter than eight characters | Enters `Abc1!`, asserts password-length error |
| 5 | should detect a duplicate username | Submits a known existing username, asserts duplicate error |
| 6 | should detect a duplicate email | Submits a known existing email, asserts duplicate error |
| 7 | should only accept registration if the terms and conditions are checked | Fills all fields but leaves terms unchecked, asserts the form does not submit |

### Casino Search (`tests/casino-search.spec.ts`)

| # | Test Case | What it does |
|---|---|---|
| 1 | should search for Sweet Bonanza and open the game | Navigates to casino lobby, searches for Sweet Bonanza, clicks the result, asserts the game iframe is visible with a populated src |

---

## Known Limitations & TODOs

- **Fragile welcome-modal close selector** — `homePage.closeAllWelcomePopups()` uses `div.css-mra9eb` to close the "Welcome to Raised Casino" popup. This is an auto-generated CSS-in-JS class and will break if the framework regenerates it. Replace with a more stable selector (e.g. `aria-label`, `data-testid`) once one is available on the live DOM.
- **Test password is hardcoded** — `DevBaba2020!` is used as the registration password and is marked with a `// TODO: Pull to .env` comment in `signUpModal.ts`. Move it to an environment variable before running in CI.
- **Validation error texts** — The exact wording for email-format, password-length, duplicate-username, and duplicate-email errors is currently best-effort (`"Email must be a valid email."` etc.) with `// TODO` comments. Verify each string against the live site and update if needed.
- **Duplicate-detection tests need seeded accounts** — Tests 5 and 6 assume `DrRoulette000` / `babicivan1337@gmail.com` already exist on staging. Replace with real seeded test accounts owned by the QA team.
- **Casino game card selector** — `casinoPage.openGame()` uses `img[alt*="<gameName>" i]`. This works for any game whose image alt text contains the game name (confirmed by HTML analysis). If a different lobby template is used, update the selector.
