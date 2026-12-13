
import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

    await page.goto('https://web.serveiqnepal.com/login');

    await page.getByRole('textbox', { name: 'Email address' })
        .fill('example@gmail.com');

    await page.getByRole('textbox', { name: 'Password' })
        .fill('1234');

    await page.getByRole('button', { name: 'Sign in', exact: true })
        .click();

   await page.waitForTimeout(5000);
});