# Category Creation Automation Testing

## Project
ServeIQ Nepal

## Testing Tool
- Playwright
- JavaScript
- Node.js

## Application URL
https://web.serveiqnepal.com/

## Test Scenario

Verify that an authenticated user can successfully create a new category in the ServeIQ Nepal application.

## Automated Test Steps

1. Playwright opens the ServeIQ Sign in Page.
2. Automatically enters a valid email address.
3. Automatically enters a valid password.
4. Clicks the Sign in button.
5. Selects the Pravidhi outlet.
6. Navigates to the Category page.
7. Clicks the Add category button.
8. Automatically enters `meat` in the Category name field.
9. Clicks the Add category button to submit the category.
10. Verifies that the newly created category `meat` is displayed in the category list.

## Test Execution

Command:

```bash
npx playwright test Automation-Testing/Category/Category.spec.js
```

## Expected Result

- Login page should open successfully.
- Email and password should be entered automatically.
- Sign in should be successful.
- Pravidhi outlet should be selected.
- Category page should open successfully.
- Category creation form should open.
- Category name should be entered automatically.
- New category should be created successfully.
- Newly created category should be displayed in the category list.

## Actual Result

New category was successfully created and displayed in the Category page.

## Status

**PASS**