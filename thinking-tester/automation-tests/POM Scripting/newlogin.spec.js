import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pageobject/login.po';


test.describe.configure({ mode: 'serial' });

test('Valid Login Test', async ({ page }) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.ValidLogin("test121@gmail.com", "nim6254#");
    await expect(page.getByText('Click on any contact to view the Contact Details')).toBeVisible();
});

test('InValid Login Test', async ({ page }) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.InvalidLogin("testter@gmail.com", "123265400");
    await expect(page.getByText('Incorrect username or password')).toBeVisible();
});