
# Login Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that users can successfully Sign in
using valid email and password.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Verifies Sign in successfull.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Login/login.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign In button should be clicked successfully.
- Login should be successfull.

## Actual Result

Login was successful.

## Status

PASS
