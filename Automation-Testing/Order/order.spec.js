import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await page.goto('https://web.serveiqnepal.com/login');

   await page.getByRole("textbox", { name: "Email address" })
        .fill("kchaulagai62@gmail.com");

    await page.getByRole("textbox", { name: "Password" })
        .fill("Krishna@#1234");

    await page.getByRole("button", { name: "Sign in", exact: true })
        .click();

   await expect(page).toHaveURL('https://web.serveiqnepal.com/');

  await page.getByRole('button', { name: 'New order' })
        .click();

  await page.getByRole('button', { name: 'Add Tea' })
        .click();

  await page.getByRole('button', { name: 'Add to cart' })
        .click();

  await page.getByRole('button', { name: 'Select table or hall…' })
        .click();

  await page.getByRole('button', { name: 'Table · Table 2 · Ground floor' })
        .click();

  await page.getByRole('button', { name: 'Place order & print KOT' })
        .click();

});
