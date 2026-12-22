# Swag Labs Playwright suite

UI tests for [saucedemo.com](https://www.saucedemo.com) and API tests for [JSONPlaceholder](https://jsonplaceholder.typicode.com), written with Playwright Test and TypeScript.

## Run

Requires Node.js 22 or later.

```bash
npm install          # also downloads Chromium
npx playwright test  # whole suite
npm run report       # open the HTML report
```

On Linux, run `npx playwright install-deps chromium` once for the system libraries.

URLs and users default to the public demo values. Override them with `UI_BASE_URL`, `API_BASE_URL`, `STANDARD_USER`, `LOCKED_USER`, `PROBLEM_USER` and `SAUCE_PASSWORD`.

## Structure

| Path | Contents |
|---|---|
| `config/env.ts` | URLs and credentials |
| `pages/` | Page objects: all UI locators and actions |
| `fixtures/test.ts` | Provides page objects to tests |
| `data/` | Test data |
| `tests/ui`, `tests/api` | Specs, run as separate projects |

## Design decisions

- Page objects act and expose locators; specs assert. Specs contain no selectors.
- Locators use placeholders, roles and `data-test`, not CSS or XPath chains.
- Web-first assertions and auto-waiting; no hard sleeps.
- Every test gets its own browser context, so tests run in parallel.
- Login error cases are data-driven.
- The sort test records the prices, sorts them, and expects the page to show that exact order.
- The `problem_user` test is marked `test.fail()` only after login, so a broken login still fails the run.

## Next steps

- Reuse login state with `storageState` and a setup project (not done, to stay within the time box).
- Run on Firefox.
- Assert checkout item totals and tax.
- Add negative API cases and schema validation with more depth.
- Add linting.

## AI use and time

Claude drafted the code and a second AI agent reviewed the first draft. I ran and approved each step.
Time includes installing the tools on a clean laptop.

Started 10:15, finished 11:09 (Israel time).
