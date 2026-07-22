import { expect } from "playwright/test";

export class EditContact {
    constructor(page) {
        this.page = page;

        this.tableRows = page.locator
            ('#myTable > tr:nth-child(669) > td:nth-child(2)');
        this.EditButton = page.locator
            ("#edit-contact");
        this.editFname = page.locator
            ("#firstName")
        this.editLname = page.locator
            ("#lastName");
        this.SubmitButton = page.locator
            ("#submit");
        this.returnButton = page.locator
            ("#return")
    }

    async EditContact(Fname, Lanme) {
        await this.tableRows.click();
        await this.EditButton.click();
        await this.editFname.fill("Tester");
        await this.editLname.fill("Testing");
        await this.SubmitButton.click();
        await this.page.waitForTimeout(3000);
        await this.returnButton.click();
        await this.page.waitForTimeout(3000);

    }}