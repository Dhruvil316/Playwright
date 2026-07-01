// built in locators
import { test, expect, Locator } from "@playwright/test";

test("Verify playwright built in locators", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/");

  // 1) .getByAltText()
  const logo: Locator = page.getByAltText("Best Website for Practice"); // mostly used to locate the images ( coz imags have alt property ) based on alt
  // mostly used to locate the images ( coz imags have alt property ) based on alt
  // use this locator when your element supports alt text such as "img" and "area" elements

  // using soft assertions
  try {
    await expect(logo).toBeVisible();
    console.log("image present");
  } catch (error) {
    console.log("image not present");
    // we can put throw error here too or can mark test as false
  }

  // 2) .getByText()
  const text: Locator = page.getByText("Do you enjoy this platform?"); // find element by text it contains
  // you can match regex  ,exact string, substring, locate by visible text
  // use this locator to find non interactive elements like div, span, p etc.
  // for interactive elements like button, a, input etc. use "role" locator

  // if multiple element match ; it throws strict mode violation

  console.log("done operation");


  // 3) .getByRole() -> to locate by implicit and explicit acessibility attributes
  // role locators include -> btns , checkbox, lists, tables and many more
  // follow W3C specs for ARIA role


  // implicit -> tag name and role is same 
  // explicit -> role and tag are different i.e checkbox - input , heading-h3 

  const tools: Locator = page.getByRole("link", { name: "Web inputs" });
  await tools.click();

  console.log(await page.url());
  await expect(page).toHaveURL(/inputs/);

  const h1: Locator = page.getByRole("heading", {
    name: "Web inputs page for Automation Testing Practice",
  });

  await expect(h1).toBeVisible();
});
