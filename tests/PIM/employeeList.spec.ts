import { test } from "@playwright/test"
import { Login } from "../../pages/login.page"
import { PIM } from "../../pages/pim.page"
import { takeScreenshot } from "../../utilities/screenshot"


let pim: PIM
let login: Login

test.beforeEach(async({page})=>{

    pim = new PIM(page)
    login = new Login(page)
    await pim.loginAndGotoPIM(login)

})


test("Verify employee list", async ({ page }) => {

    await pim.verifyEmployeeList()

})

test.skip("Verify pagination of employee table", async ({ page }) => {

    await pim.verifyEmployeelistPagination()

})

test.afterEach(async ({ page }, testInfo) => {

    await takeScreenshot(page, testInfo)
})