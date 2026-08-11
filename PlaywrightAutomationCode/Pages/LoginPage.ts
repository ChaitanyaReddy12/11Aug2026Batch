import { expect, Page } from "@playwright/test";
import { pageFixture } from "../hooks/pageFixture";

export class LoginPage {

    constructor(public page: Page) {

        this.page = page
    }

    public Elements = {

        OrangeHRMLogoAlt : "company-branding",
        loginText : "//*[text()='Login']",
        usernameTextbox : '//*[@name="username"]',
        passwordTextbox : '//*[@name="password"]',
        loginButton : '//*[@type="submit"]',
        forgotYourpasswordLink:'//*[text()="Forgot your password? "]'
    }

    async navigateToOrangeHRM(url : string){

        await pageFixture.page.goto(url)

        await pageFixture.page.waitForLoadState('load',{timeout:6000})

        console.log(await pageFixture.page.title())  

        console.log(await pageFixture.page.url())
    }

    async  verifyWebElements(){

        await expect(pageFixture.page.getByAltText(this.Elements.OrangeHRMLogoAlt)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.usernameTextbox)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.passwordTextbox)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.loginButton)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.loginText)).toBeVisible()

        await expect(pageFixture.page.locator(this.Elements.forgotYourpasswordLink)).toBeVisible()
    }

    async enterCredentials(username : any , password: any){

        await pageFixture.page.locator(this.Elements.usernameTextbox).fill(username)

        await pageFixture.page.locator(this.Elements.passwordTextbox).fill(password)

        await pageFixture.page.locator(this.Elements.loginButton).click()
    }

    async clickForgotYourpasswordLink(){

        await pageFixture.page.locator(this.Elements.forgotYourpasswordLink).click()
    }

    async additionalWait(){

        await pageFixture.page.waitForTimeout(5000)
    }
}