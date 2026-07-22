import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pageobject/login.po';
import { Addcontact } from '../../../pageobject/addcontact.po';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
})
test.describe('add new contact', () => {
    test('Add Contact List', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const addContact = new Addcontact(page);
        await loginPage.ValidLogin("test121@gmail.com,", "nim6254#");
        await expect(page.getByText('Click on any contact to view the Contact Details')).toBeVisible();
        await addContact.Addcontact("nimesh", "poudyal");
        await expect(page.getByText('nimesh poudyal')).toBeVisible();
    });
});