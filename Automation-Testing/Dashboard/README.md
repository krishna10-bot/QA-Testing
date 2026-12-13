
# Dashboard Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that the Dashboard page loads successfully after a user logs in with valid credentials.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign in Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Verifies that the user is successfully redirected to the Dashboard page.
6. Verifies that the Dashboard content is displayed correctly.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Dashboard/dashboard.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign in should be successful.
- User should be redirected to the Dashboard page.
- Dashboard content should load successfully.

## Actual Result

Dashboard page loaded successfully after login.

## Status

PASS
