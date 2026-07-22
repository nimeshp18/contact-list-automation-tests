import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pageobject/login.po';
import { EditContact } from '../../../pageobject/editcontact.po'


test.beforeEach(async ({ page }) => {
    await page.goto('/');
})

test('Edit Contact', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const editContact = new EditContact(page);
    await loginPage.ValidLogin("test121@gmail.com,", "nim6254#");
    await editContact.EditContact("Tester", "Testing ");
    await expect(page.getByText('Tester Testing')).toBeVisible();
});
