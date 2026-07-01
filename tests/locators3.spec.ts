import { test, expect } from "@playwright/test";

test("test getByLable locator", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await expect(
    page.getByRole("heading", {
      name: "Automation Testing Practice",
    })
  ).toBeVisible();

  await page.getByPlaceholder("Enter Name").fill("Testing name");
  await page.getByPlaceholder("Enter EMail").fill("test@gmail.com");
  await page.getByPlaceholder("Enter Phone").fill("12345");

  await page.waitForTimeout(5000) ;


  /* 
    For getByLabel() to work, they must match: "for" and "id" must be same 
    
    <label for="name">Name:</label>
    <input id="name">

or

    <label>
        Name:
        <input>
    </label>

  */ 
  await page.getByLabel("Name:").fill("Testing name") ;
  await page.getByLabel("Email:").fill("test@gmail.com") ;
  await page.getByLabel("Phone:").fill("12345") ;
});
