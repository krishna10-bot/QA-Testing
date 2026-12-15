
import {test , expect} from "@playwright/test"

test("UI Testing of ServeIQ", async({page}) => {

     await page.goto("https://web.serveiqnepal.com/login");
    
    await expect( 
        page.getByRole("textbox",{name:"Email address"})
       )
       .toBeVisible();
    
    await expect(
        page.getByRole("textbox",{name:"Password"})
    )
    .toBeVisible();

    await expect(
        page.getByRole("button",{name:"Sign in ", exact:true})
    )
    .toBeVisible();

    await page.waitForTimeout(5000);

});