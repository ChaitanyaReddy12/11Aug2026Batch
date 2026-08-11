import { expect, Page } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";

export class AdminPage {

    constructor(public page: Page) {

        this.page = page
    }

    public Elements = {

        usernameTextbox : ".oxd-input.oxd-input--active"
    }

    async  verifyWebElements(){

        await expect(pageFixture.page.getByAltText(this.Elements.usernameTextbox)).toBeVisible()

    }

    async enterUsername(username : any ){

        await pageFixture.page.locator(this.Elements.usernameTextbox).last().fill(username)

    }

    async additionalWait(){

        await pageFixture.page.waitForTimeout(5000)
    }
}