import { test, expect } from '@playwright/test';

test.describe("Valid login tests", () => {
  test("Valid login test", async ({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    await page.getByPlaceholder("Email").fill("test121@gmail.com");
    await page.getByPlaceholder("Password").fill("nim6254#");
    await page.getByRole('button', { name: 'Submit' }).click();

    const valid = page.locator("//p[text()='Click on any contact to view the Contact Details']");
    await expect(valid).toHaveText('Click on any contact to view the Contact Details');
  });
});

test.describe("Invalid login tests", () => {
  test("Invalid login test", async ({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    await page.getByPlaceholder("Email").fill("test12345621@gmail.com");
    await page.getByPlaceholder("Password").fill("123456");
    await page.getByRole('button', { name: 'Submit' }).click();

    const invalid = page.locator('//*[@id="error"]');
    await expect(invalid).toHaveText('Incorrect username or password');
  });

  test("Empty Email Field", async ({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

    await page.getByPlaceholder("Email").fill('');
    await page.getByPlaceholder("Password").fill('nim6934#');
    await page.getByRole('button', { name: 'Submit' }).click();

    const error = page.locator('//*[@id="error"]');
    await expect(error).toHaveText('Incorrect username or password');
  });
});


