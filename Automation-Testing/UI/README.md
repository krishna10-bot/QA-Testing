# Login Page UI Testing

## Project
ServeIQ Nepal

## Application URL
https://web.serveiqnepal.com/login

## Testing Type
UI Testing (Automation Testing)

## Testing Tools

- Playwright
- JavaScript
- Node.js
- VS Code

## Test Objective
To verify that the Login Page UI elements are properly displayed and visible to users.

## Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Verify Email Address field | Email field should be visible |
| TC02 | Verify Password field | Password field should be visible |
| TC03 | Verify Sign In button | Sign In button should be visible |

## Test Execution

**Command:**

```bash
npx playwright test loginPageUI.spec.js
```

## Actual Result
- Email Address field is visible.
- Password field is visible.
- Sign In button is visible.

## Test Status
**PASS** – All three UI elements were successfully verified.

## Notes
- This test checks the visibility of login page elements.
- No login credentials are entered.
- No actual login functionality is tested.
- The test is automated using Playwright.

## Conclusion
The ServeIQ Nepal Login Page UI elements are displaying correctly and all defined visibility checks have passed.