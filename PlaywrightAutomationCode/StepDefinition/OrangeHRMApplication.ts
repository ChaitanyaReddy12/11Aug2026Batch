import { LoginPage } from "../Pages/LoginPage";
import { CredentialsOrangeHRM } from "../Files/TestData.json"
import { Given, Then } from "@cucumber/cucumber";
import { pageFixture } from "../hooks/pageFixture";
import { HomePage } from "../Pages/HomePage";
import { ForgotYourPasswordPage } from "../Pages/ForgotYourPasswordPage";
import { AdminPage } from "../Pages/AdminPage";

let lp: LoginPage

let hp: HomePage

let fyp: ForgotYourPasswordPage

let ap: AdminPage

// ADO_IDs: TC_1234

Given('I launch the orangeHRM application', async function () {

    lp = new LoginPage(pageFixture.page)

    await pageFixture.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    lp.navigateToOrangeHRM(CredentialsOrangeHRM.url)
})

Then('I verify Login functionality for the orangeHRM application', async function () {

    lp = new LoginPage(pageFixture.page)

    lp.additionalWait()

    lp.enterCredentials(CredentialsOrangeHRM.username, CredentialsOrangeHRM.password)

    lp.additionalWait()
})

Then('I logout', async function () {

    hp = new HomePage(pageFixture.page)

    hp.additionalWait()

    hp.clickUserDropdown()

    hp.additionalWait()

    hp.clickLogoutTab()

    hp.additionalWait()
})

Then('I verify forgot yoiur password functionality', async function () {

    lp = new LoginPage(pageFixture.page)

    lp.clickForgotYourpasswordLink()

    await pageFixture.page.waitForTimeout(5000)

    fyp = new ForgotYourPasswordPage(pageFixture.page)

    fyp.enterUsername(CredentialsOrangeHRM.usernameFYP)

    await pageFixture.page.waitForTimeout(5000)

    fyp.clickCancelButton()

    await pageFixture.page.waitForTimeout(5000)

})

Then('I enter username in the admin page', async function () {

    hp = new HomePage(pageFixture.page)

    hp.clickAdminTab()

    await pageFixture.page.waitForTimeout(5000)

    ap = new AdminPage(pageFixture.page)

    ap.enterUsername(CredentialsOrangeHRM.username)

    await pageFixture.page.waitForTimeout(5000)

})

Then('min and max', async function () {

    const numbers: number[] = [3, 7, 1, 9, 4]

    const min = Math.min(...numbers)
    const max = Math.max(...numbers)

    console.log("Min:", min)
    console.log("Max:", max)
})