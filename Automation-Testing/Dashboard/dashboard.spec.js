
import { test, expect } from '@playwright/test';

test('Verify ServeIQ Dashboard', async ({ page }) => {

    // Open Login Page
    await page.goto('https://web.serveiqnepal.com/login');

    // Enter Email
    await page.getByRole('textbox', { name: 'Email address' })
        .fill('example@gmail.com');

    // Enter Password
    await page.getByRole('textbox', { name: 'Password' })
        .fill('example1234');

    // Click Sign In
    await page.getByRole('button', { name: 'Sign in', exact: true })
        .click();

    // Verify Dashboard Heading
    await expect(page.getByRole('heading', { name: 'Dashboard' }))
         .toBeVisible();

    // Verify Main Dashboard Area
    await expect(page.getByRole('main'))
       .toBeVisible();

    // Verify Dashboard URL is not the login page
    await expect(page).not.toHaveURL(/\/login/);
 
    // Keep dashboard visible 
await page.waitForTimeout(10000);
});
