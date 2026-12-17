# Staff Creation Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that an authenticated user can successfully add a new staff member.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign in Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Verifies that the user is successfully redirected to the Dashboard page.
6. Selects the Pravidhi outlet.
7. Navigates to the Staff page.
8. Clicks the Add staff button.
9. Automatically enters `manish adhikari` in the Full name field.
10. Selects `waiter` from the Role dropdown.
11. Automatically enters `manish@gmail.com` in the Login email field.
12. Clicks the Add staff member button.
13. Verifies that the newly added staff member `manish adhikari` is displayed in the Staff list.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Staff/staff.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign in should be successful.
- User should be redirected to the Dashboard page.
- P Pravidhi outlet should be selected.
- Staff page should open successfully.
- Staff creation form should open.
- Full name should be entered automatically.
- Waiter role should be selected successfully.
- Login email should be entered automatically.
- New staff member should be added successfully.
- Newly added staff member `manish adhikari` should be displayed in the Staff list.

## Actual Result

New staff member was successfully added.

## Status

**PASS**