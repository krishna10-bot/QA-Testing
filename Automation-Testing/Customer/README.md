# Customer Creation Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that an authenticated user can successfully add a new customer with a full name and phone number in the ServeIQ Nepal application.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign in Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Verifies that the user is successfully redirected to the Dashboard page.
6. Selects the Pravidhi outlet.
7. Navigates to the Customers page.
8. Clicks the Add customer button.
9. Automatically enters `manish` in the Full name field.
10. Automatically enters `9812345672` in the Phone field.
11. Clicks the Add customer button to submit the form.
12. Verifies that the newly added customer `manish` is displayed in the Customers list.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Customers/customers.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign in should be successful.
- User should be redirected to the Dashboard page.
- P Pravidhi outlet should be selected.
- Customers page should open successfully.
- Customer creation form should open.
- Full name and phone number should be entered automatically.
- New customer should be added successfully.
- Newly added customer should be displayed in the Customers list.

## Actual Result

Customer with phone number was successfully added and displayed in the Customers page.

## Status

**PASS**