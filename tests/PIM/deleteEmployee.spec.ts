import { test } from "@playwright/test"
import { Login } from "../../pages/login.page"
import { PIM } from "../../pages/pim.page"
import { takeScreenshot } from "../../utilities/screenshot"

let login: Login
let pim: PIM

test.beforeEach(async ({ page }) => {

    login = new Login(page)
    pim = new PIM(page)

    await pim.loginAndGotoPIM(login)

})

test("Delete employee", async () => {

    await pim.deleteEmployee()

})

test.afterEach(async ({ page }, testInfo) => {

    await takeScreenshot(page, testInfo)
    
})