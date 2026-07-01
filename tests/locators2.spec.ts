import { test, expect, Locator } from "@playwright/test";

// uncommnet the project for zomato in playwright.config.ts file 
test("test getByRole locator", async ({ page }) => {
    await page.waitForTimeout(2000);
  await page.goto("https://www.zomato.com/vadodara" );

  const tools: Locator = page.getByRole("heading", { name: "Delivery" });

  await tools.click();

  console.log(page.url());

  /* 
    this will work for 
    <a> 
        <p>Burger</p>
    </a>
  */
  await page.getByRole("link", { name: "Burger" }).first().click();

  const heading: Locator = page.getByRole("heading", {
    name: "Burger Delivery in Vadodara",
  });

  await expect(heading).toBeVisible() ; 

});
