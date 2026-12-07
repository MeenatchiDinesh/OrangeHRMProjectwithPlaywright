import { test } from "@playwright/test"
import { Login } from "../../pages/login.page"
import { normalize } from "node:path"
import { PIM } from "../../pages/pim.page"
import loginData from "../../test-data/loginData.json"
import { verifyTitleAndUrl, waitForLoading, waitForTime } from "../../utilities/commonUtils"
import { takeScreenshot } from "../../utilities/screenshot"

test("Logout from OrangeHRM", async ({ page }) => {

    let login = new Login(page)
    let pim = new PIM(page)

    await login.navigateToLoginPage()
    await login.loginToOrangeHRM(loginData[0].userName, loginData[0].password)
    await pim.logout()
    await waitForLoading(page)
    await verifyTitleAndUrl(page, "OrangeHRM", /login/)

})

test.afterEach(async ({ page }, testinfo) => {
    await takeScreenshot(page, testinfo)
})