import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("http://localhost:5173");

  // Expect a title "to contain" a substring.
  await expect(page.getByText("Vite + Lit")).toBeVisible();

  // Get a button with the text "count is 0"
  // const button = page.getByRole("button", { name: "count is 0" });
  // await button.click();
  // await expect(page.getByRole("button", { name: "count is 1" })).toBeVisible();

  const allsButtons = page.getByRole("button");
  await allsButtons.evaluateAll((buttons) => {
    console.log(buttons[0].textContent);
    console.log(buttons[1].textContent);
  });
  // console.log(allsButtons);
  // expect(allsButtons).toHaveCount(2);
});
