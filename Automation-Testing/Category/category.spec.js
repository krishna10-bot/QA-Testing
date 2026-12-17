import { test, expect } from '@playwright/test';

test('Add new category', async ({ page }) => {
  await page.goto('https://web.serveiqnepal.com/login');

  await page.getByRole('textbox', { name: 'Email address' }).fill('kchaulagai62@gmail.com');

  await page.getByRole('textbox', { name: 'Password' }).fill('Krishna@#1234');

  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await page.getByRole('button', { name: 'P Pravidhi' }).click();

  await page.getByRole('link', { name: 'Category' }).first().click();

  await page.getByRole('button', { name: 'Add category' }).click();

  await page.getByRole('textbox', { name: 'Category name' }).fill('meat');

  await page.getByRole('button', { name: 'Add category' }).click();

  await expect(
    page.getByText("meat",{exact:true})
          )
          .toBeVisible();
});

