import { expect, Page } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";

export class ForgotYourPasswordPage {

    constructor(public page: Page) {

        this.page = page
    }

    public Elements = {
        usernameTextbox : '//*[@name="username"]',
        resetPasswordButton : '//*[@type="submit"]',
        cancelButton: '//*[@type="button"]',
    }

    async  verifyWebElements(){

        await expect(pageFixture.page.locator(this.Elements.usernameTextbox)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.resetPasswordButton)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.cancelButton)).toBeVisible()
    }

    async enterUsername(username : any){

        await pageFixture.page.locator(this.Elements.usernameTextbox).fill(username)
    }

    async clickCancelButton(){

        await pageFixture.page.locator(this.Elements.cancelButton).click()
    }

    async clickResetPasswordButton(){

        await pageFixture.page.locator(this.Elements.resetPasswordButton).click()
    }

    async additionalWait(){

        await pageFixture.page.waitForTimeout(5000)
    }
}