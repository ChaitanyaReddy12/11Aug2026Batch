import { expect, Page } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";

export class HomePage {

    constructor(public page: Page) {

        this.page = page
    }

    public Elements = {

        userDropdown : ".oxd-userdropdown-tab",
        logoutTab : "//*[text()='Logout']",
        adminTab:"//*[text()='Admin']"
    }

    async  verifyWebElements(){

        await expect(pageFixture.page.locator(this.Elements.userDropdown)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.logoutTab)).toBeVisible()
    }

    async clickUserDropdown(){

        await pageFixture.page.locator(this.Elements.userDropdown).click()
    }

    async clickLogoutTab(){

        await pageFixture.page.locator(this.Elements.logoutTab).click()
    }

     async clickAdminTab(){

        await pageFixture.page.locator(this.Elements.adminTab).click()
    }

    async additionalWait(){

        await pageFixture.page.waitForTimeout(5000)
    }
}