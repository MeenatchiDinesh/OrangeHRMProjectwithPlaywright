import { test, expect } from "@playwright/test"
import loginData from "../../test-data/loginData.json"
import { Login } from "../../pages/login.page"
import { takeScreenshot } from "../../utilities/screenshot"


for (let data of loginData) {

    test(`Login with ${data.scenario}`, async ({ page },testInfo) => {

        let login = new Login(page)
        

        await login.navigateToLoginPage()

        await login.loginToOrangeHRM(data.userName, data.password)

        if (data.scenario == "Valid credentials") {
            await expect(page).toHaveURL(/dashboard/)
            await expect(login.menuDashboard).toBeVisible()
        }
        else if (data.scenario == "Empty credentials") {
            await expect(login.txtRequired[0]).toBeVisible()
            await expect(login.txtRequired[1]).toBeVisible()
        }
        else {
            await expect(login.txtFailure).toBeVisible()
        }

    })

}
 
test.afterEach(async({page}, testInfo)=>{

    await takeScreenshot(page,testInfo)
})