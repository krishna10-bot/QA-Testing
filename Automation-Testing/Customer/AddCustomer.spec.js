import { test, expect } from '@playwright/test';

test('Verify new customer', async ({ page }) => {

        await page.goto('https://web.serveiqnepal.com/login');

        await page.getByRole('textbox', { name: 'Email address' }).fill('kchaulagai62@gmail.com');

        await page.getByRole('textbox', { name: 'Password' }).fill('Krishna@#1234');

        await page.getByRole('button', { name: 'Sign in', exact: true }).click();

        await expect(page).toHaveURL("https://web.serveiqnepal.com/");

        await page.getByRole('button', { name: 'P Pravidhi' }).click();      

        await page.getByRole('link', { name: 'Customers' }).click();

        await page.getByRole('button', { name: 'Add customer' }).click();

        await page.getByRole('textbox', { name: 'Full name' }).fill('manish');

        await page.getByRole('textbox', { name: 'Phone', exact: true }).fill('9812345672');

        await page.getByRole('button', { name: 'Add customer' }).click();

        await expect(
            page.getByText('manish', { exact: true })
                )
               .toBeVisible();

});

