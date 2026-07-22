import { expect } from "playwright/test";
export class Addcontact {
    constructor(page) {
        this.page = page;

        this.addnewcontact = page.locator
            ("#add-contact")
        this.fname = page.locator
            ("#firstName")
        this.lname = page.locator
            ("#lastName")
        this.submitbutton = page.locator
            ("#submit");
    };

    async Addcontact(Fname, Lname) {
        await this.addnewcontact.click();
        await this.fname.fill("nimesh");
        await this.lname.fill("poudyal");
        await this.submitbutton.click();

    }
}