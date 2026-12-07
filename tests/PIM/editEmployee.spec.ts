import { test } from "@playwright/test"
import { PIM } from "../../pages/pim.page"
import { Login } from "../../pages/login.page"
import { takeScreenshot } from "../../utilities/screenshot"

let pim: PIM
let login: Login

test.beforeEach(async ({ page }) => {

    pim = new PIM(page)
    login = new Login(page)
    await pim.loginAndGotoPIM(login)

})

test("Edit employee details", async () => {

    await pim.editEmployee()

})

test.afterEach(async ({ page }, testInfo) => {

    await takeScreenshot(page, testInfo)
})



