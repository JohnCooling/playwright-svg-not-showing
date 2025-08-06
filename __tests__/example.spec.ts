import { test } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("http://localhost:3006");

  await page.screenshot({ path: "screenshot.png", fullPage: true });
});
