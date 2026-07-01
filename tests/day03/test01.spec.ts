import { test, expect } from "@playwright/test";

test("filter", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  /* 
        It will search for a particular string somewhere inside the element,
        possibly in a descendant element, case-insensitively
    */
  await page
    .locator("#productTable tr")
    .filter({ hasText: "Tablet" })
    .getByRole("checkbox")
    .check();

  // 002 - verify laptop price
  const laptop_row = page
    .locator("#productTable tr")
    .filter({ hasText: "Laptop" });
  // check the thrid column/child
  await expect(laptop_row.locator("td").nth(2)).toHaveText("$19.99");

  // 003 - rows count 
  const rows_count = await page
    .locator('table[name="BookTable"] tr') // this table has attribute name
    .filter({ hasNotText: "Muke" })
    // .count();
    .allTextContents() ; 
  console.log("Rows in BookTable : ", rows_count);

//   NOTE : 
//   page.getByRole() -> looks for accessible name 
//   we can give accessible name by : aria-label="Book Table" or aria-labelledby
//   Now you can write

//  const table = page.getByRole("table", {
//      name: "Book Table"
//  });
//               OR
// <h2 id="books">Book Table</h2>
// <table aria-labelledby="books">

  await page.waitForTimeout(2000); // hard wait for 5 second

});
