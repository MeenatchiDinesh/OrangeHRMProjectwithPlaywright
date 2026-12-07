import { test } from "@playwright/test"
import { PIM } from "../../pages/pim.page"
import { takeScreenshot } from "../../utilities/screenshot"
import { Login } from "../../pages/login.page"


let pim: PIM
let login: Login

test.beforeEach(async({page})=>{

    pim = new PIM(page)
    login = new Login(page)
    await pim.loginAndGotoPIM(login)

})

test("Search employee using employee name", async ({ page }) => {

    await pim.searchEmployeeUsingName()

})

test("Search employee using employee id", async ({ page }) => {

    await pim.searchEmployeeUsingID()
})


test("Search employee with invalid ID", async ({ page }) => {

    await pim.searchEmployeeWithInvalidID()

})

test("Search employee with empty fields",async({page})=>{
    
    await pim.searchEmployeeWithEmptyFields()

})

test.only("Reset search",async({page})=>{

    await pim.resetSearch()

})

test.afterEach(async ({ page }, testInfo) => {
    await takeScreenshot(page, testInfo)
})

