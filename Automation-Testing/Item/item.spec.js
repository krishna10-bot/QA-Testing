import { test, expect } from '@playwright/test';

test('Add new item', async ({ page }) => {
  await page.goto('https://web.serveiqnepal.com/login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('kchaulagai62@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Krishna@#1234');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page).toHaveURL("https://web.serveiqnepal.com/");
  await page.getByRole('button', { name: 'P Pravidhi' }).click();
  await page.getByRole('link', { name: 'Items' }).click();
  await page.getByRole('button', { name: 'Add item' }).click();
  await page.getByRole('textbox', { name: 'Item name' }).fill('coke');
  await page.getByRole('textbox', { name: 'Base price' }).fill('100');
  await page.getByRole('button', { name: 'Save item' }).click();
  
  await expect(
           page.getByText("coke",{exact:true})
              )
              .toBeVisible();
});