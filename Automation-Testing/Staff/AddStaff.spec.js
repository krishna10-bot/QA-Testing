import { test, expect } from '@playwright/test';

test('Add new staff', async ({ page }) => {
  await page.goto('https://web.serveiqnepal.com/login');
  await page.getByRole('textbox', { name: 'Email address' }).fill('kchaulagai62@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Krishna@#1234');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
   
  await expect(page).toHaveURL("https://web.serveiqnepal.com/");

  await page.getByRole('button', { name: 'P Pravidhi' }).click();
  await page.getByRole('link', { name: 'Staff' }).click();
  await page.getByRole('button', { name: 'Add staff' }).first().click();
  await page.getByRole('textbox', { name: 'Full name' }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('manish adhikari');
  await page.getByLabel('Role').selectOption('waiter');
  await page.getByRole('textbox', { name: 'Login email' }).fill('manish@gmail.com');
  await page.getByRole('button', { name: 'Add staff member' }).click();

  await expect(
    page.getByText("manish adhikari",{expect:true})
              )
              .toBeVisible();
    await page.waitForTimeout(5000);

});