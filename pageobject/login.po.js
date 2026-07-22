import { expect } from "playwright/test";


export class LoginPage {
    constructor(page) {
        this.page = page;

        this.emailInput = page.locator
            ('//*[@id="email"]');
        this.passwordInput = page.locator
            ('//*[@id="password"]');
        this.submitButton = page.locator
            ('//*[@id="submit"]');

    };
    async ValidLogin(Email, Passoword) {
        await this.emailInput.fill("test121@gmail.com");
        await this.passwordInput.fill("nim6254#");
        await this.submitButton.click();

    }
    async InvalidLogin(Email, Password) {
        await this.emailInput.fill("testter@gmail.com");
        await this.passwordInput.fill("123265400");
        await this.submitButton.click();

    }

}