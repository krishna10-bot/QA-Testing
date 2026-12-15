
import { test, expect } from '@playwright/test';

test('Verify Reservation Creation', async ({ page }) => {

  // Step 1: Open login page
  await page.goto('https://web.serveiqnepal.com/login');

  // Step 2: Login
  await page.getByRole('textbox', { name: 'Email address' })
    .fill("kchaulagai62@gmail.com");

  await page.getByRole('textbox', { name: 'Password' })
    .fill("Krishna@#1234");

  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  // Step 3: Wait for dashboard
  await expect(page.getByRole('button', { name: 'Add' }))
    .toBeVisible({ timeout: 15000 });

  // Step 4: Open Add Reservation form
  await page.getByRole('button', { name: 'Add' }).click();

  // Step 5: Guest details
  await page.getByRole('textbox', { name: 'Guest name' })
    .fill('ram');

  await page.getByRole('textbox', { name: 'Contact number' })
    .fill('9812345678');

  // Step 6: Estimated guests
  // Male, Female and Children
  const guestCounts = page.locator('input[type="number"]');

  await expect(guestCounts).toHaveCount(3);

  await guestCounts.nth(0).fill('1');
  await guestCounts.nth(1).fill('0');
  await guestCounts.nth(2).fill('0');

  // Step 7: Guest origin
  await page.getByRole('combobox').nth(1).selectOption('20');

  // Step 8: Select floor / area
  await page.getByLabel('Floor / area*')
    .selectOption('438a9cff-b119-4b8e-9f1d-60c1c31e3e8a');

  // Step 9: Select table
  await page.getByRole('button', { name: 'Table', exact: true }).click();

  await page.getByRole('button', {
    name: 'Table 1 4 seats Open'
  }).click();

  // Step 10: Submit reservation
  await page.getByRole('button', { name: 'Add reservation' }).click();

  await page.waitForTimeout(5000);

});
