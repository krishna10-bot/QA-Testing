
import { test, expect } from "@playwright/test";

test("Verify Login Page", async ({ page }) => {

    // Website navigation
    await page.goto("https://web.serveiqnepal.com/login");

    // Enter email
    await page.getByRole("textbox", { name: "Email address" })
        .fill("example@gmail.com");

    // Enter password
    await page.getByRole("textbox", { name: "Password" })
        .fill("example1234");

    // Click Sign in button
    await page.getByRole("button", { name: "Sign in", exact: true })
        .click();

    // Verify successful login
    await expect(page).toHaveURL("https://web.serveiqnepal.com/");
    await page.waitForTimeout(5000);

});
