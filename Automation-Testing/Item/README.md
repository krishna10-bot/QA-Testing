# Item Creation Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that an authenticated user can successfully create a new item with its name and base price in the ServeIQ Nepal application.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign in Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Verifies that the user is successfully redirected to the Dashboard page.
6. Selects the  Pravidhi outlet.
7. Navigates to the Items page.
8. Clicks the Add item button.
9. Automatically enters `coke` in the Item name field.
10. Automatically enters `100` in the Base price field.
11. Clicks the Save item button.
12. Verifies that the newly created item `coke` is displayed in the Items list.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Items/items.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign in should be successful.
- User should be redirected to the Dashboard page.
- P Pravidhi outlet should be selected.
- Items page should open successfully.
- Item creation form should open.
- Item name and base price should be entered automatically.
- New item should be saved successfully.
- Newly created item `coke` should be displayed in the Items list.

## Actual Result

Item with a base price was successfully created and displayed in the Items page.

## Status

**PASS**