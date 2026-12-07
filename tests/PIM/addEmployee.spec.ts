import { test } from "@playwright/test";
import { Login } from "../../pages/login.page";
import { PIM } from "../../pages/pim.page";
import { takeScreenshot } from "../../utilities/screenshot";
import loginData from "../../test-data/loginData.json"

let scenario = ["Add employee", "Add employee without name"]

for (let add of scenario) {
    test(`${add}`, async ({ page }) => {

        let loginFunc = new Login(page)
        let pim = new PIM(page)

        await loginFunc.navigateToLoginPage()
        await loginFunc.loginToOrangeHRM(loginData[0].userName, loginData[0].password)

        await pim.navigateToPIM()
        if (add == "Add employee") {
            await pim.addEmployee()
        }
        else {
            await pim.addWithoutName()
        }

    })
}



test.afterEach(async ({ page }, testInfo) => {

    
    await takeScreenshot(page, testInfo)

})