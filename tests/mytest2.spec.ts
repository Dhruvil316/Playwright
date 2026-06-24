import { test, expect } from "@playwright/test";

test("my test 2", async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");

  const blogLink = page.getByRole("link", { name: "Blog" });

  await expect(blogLink).toHaveAttribute(
    "href",
    "https://www.pavantestingtools.com/"
  );

});
