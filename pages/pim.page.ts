import { Page, Locator, expect } from "@playwright/test";
import employeeData from "../test-data/employeeData.json"
import { Login } from "./login.page";
import loginData from "../test-data/loginData.json"
import { clearDropDown, getRandomNumber, getRandomString, selectValueFromDropDown, waitForLoading } from "../utilities/commonUtils";
import searchData from "../test-data/searchData.json"


export class PIM {

    page: Page

    // add

    menuPIM: Locator;
    btnAdd: Locator
    txtboxFirstname: Locator
    txtboxMiddlename: Locator
    txtboxLastname: Locator
    txtboxEmpId: Locator
    btnSave: Locator
    titlePersonalDetails: Locator
    msgRequired: Locator[]

    // list

    linkEmployeelist: Locator
    table: Locator
    tableColumn: Locator
    //rowCount : Locator
    pageNavigation: Locator
    employeenIdList: Locator;
    previousList: Locator;
    nextList: Locator;

    // search

    employeenFirstNameList: Locator;
    employeenLastNameList: Locator;
    txtEmpname: Locator
    txtEmpId: Locator
    btnSearch: Locator
    msgRecordFound: Locator
    tableRow: Locator
    msgNoRecord: Locator
    dropDownEmpStatus : Locator
    dropDownInclude : Locator
    txtSupervisor : Locator
    dropDownJobTitle : Locator
    dropDownSubUnit : Locator
    btnReset : Locator

    // edit

    iconEdit : Locator

    // delete 

    iconDelete : Locator
    btnConfirmDelete : Locator

    // logout

    userNameDropdown : Locator
    logoutLink : Locator

    constructor(page: Page) {

        this.page = page

        this.menuPIM = page.getByRole("link", { name: "PIM", exact: true })

        // Add employee
        this.btnAdd = page.locator("//button[text()=' Add ']")
        this.txtboxFirstname = page.getByPlaceholder("First Name", { exact: true })
        this.txtboxMiddlename = page.getByPlaceholder("Middle Name", { exact: true })
        this.txtboxLastname = page.getByPlaceholder("Last Name", { exact: true })
        this.txtboxEmpId = page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
        this.btnSave = page.getByRole("button", { name: " Save ", exact: true })

        this.titlePersonalDetails = page.locator("//h6[text()='Personal Details']")
        this.msgRequired = [page.locator("//span[text()='Required']").nth(0),
        page.locator("//span[text()='Required']").nth(1)]


        // Employee list

        this.linkEmployeelist = page.getByRole("link", { name: "Employee List ", exact: true })
        this.table = page.getByRole("table")
        this.tableColumn = page.getByRole("columnheader")
        //this.rowCount = page.locator("//div[@class='orangehrm-horizontal-padding orangehrm-vertical-padding']/span")
        this.employeenIdList = page.locator(".oxd-table-body .oxd-table-row .oxd-table-cell:nth-child(2)")
        this.pageNavigation = page.locator("[aria-label='Pagination Navigation']")
        this.previousList = page.getByRole("button", { name: "1", exact: true })
        this.nextList = page.getByRole("button", { name: "2", exact: true })

        // Search list

        this.txtEmpname = page.getByPlaceholder("Type for hints...", { exact: true }).first()
        this.txtEmpId = page.locator("//label[text()='Employee Id']/../following-sibling::div/input")
        this.btnSearch = page.getByRole("button", { name: " Search ", exact: true })
        this.msgRecordFound = page.locator("//div[@class='orangehrm-horizontal-padding orangehrm-vertical-padding']/span")
        this.employeenFirstNameList = page.locator(".oxd-table-body .oxd-table-row .oxd-table-cell:nth-child(3)")
        this.employeenLastNameList = page.locator(".oxd-table-body .oxd-table-row .oxd-table-cell:nth-child(4)")
        this.tableRow = page.locator(".oxd-table-body .oxd-table-row")
        this.msgNoRecord = page.locator("//span[text()='No Records Found']")

        this.dropDownEmpStatus = page.locator("//label[text()='Employment Status']/../following-sibling::div/div/div/div[@class='oxd-select-text-input']")
        this.dropDownInclude = page.locator("//label[text()='Include']/../following-sibling::div/div/div/div[@class='oxd-select-text-input']")
        this.txtSupervisor = page.getByPlaceholder("Type for hints...", { exact: true }).nth(1)
        this.dropDownJobTitle = page.locator("//label[text()='Job Title']/../following-sibling::div/div/div/div[@class='oxd-select-text-input']")
        this.dropDownSubUnit = page.locator("//label[text()='Sub Unit']/../following-sibling::div/div/div/div[@class='oxd-select-text-input']")
        this.btnReset = page.getByRole("button",{name:" Reset ",exact:true})

        this.iconEdit = page.locator("//i[@class='oxd-icon bi-pencil-fill']").first()

        this.iconDelete = page.locator("//i[@class='oxd-icon bi-trash']")
        this.btnConfirmDelete = page.locator("//i[@class='oxd-icon bi-trash oxd-button-icon']")

        this.userNameDropdown = page.locator(".oxd-userdropdown-name")
        this.logoutLink = page.getByRole("menuitem",{name:"Logout",exact:true})
    }

    async navigateToPIM(){
        await this.menuPIM.click()
    }

    async loginAndGotoPIM(login:Login) {

        await login.navigateToLoginPage()
        await login.loginToOrangeHRM(loginData[0].userName, loginData[1].password)
        await this.menuPIM.click()

    }

    async addEmployee() {

        await this.btnAdd.click()

        await this.txtboxFirstname.fill(employeeData.firstname)
        await this.txtboxMiddlename.fill(employeeData.middlename)
        await this.txtboxLastname.fill(employeeData.lastname)
        let empID = await this.txtboxEmpId.inputValue()

        await this.btnSave.click()

        await expect(this.titlePersonalDetails).toBeVisible({ timeout: 10000 })
        await this.txtboxEmpId.waitFor({ state: "attached" });
        await expect(this.txtboxEmpId).toHaveValue(empID)

    }

    async addWithoutName() {

        await this.btnAdd.click()

        await this.txtboxFirstname.fill("")
        await this.txtboxMiddlename.fill("")
        await this.txtboxLastname.fill("")


        await this.btnSave.click()

        await expect(this.msgRequired[0]).toBeVisible()
        await expect(this.msgRequired[1]).toBeVisible()


    }

    async verifyEmployeeList() {

        //* Verify the web table

        await this.linkEmployeelist.click()
        await expect(this.table).toBeVisible()

        await this.tableColumn.first().waitFor({ state: "visible", timeout: 10000 });
        let colCount = await this.tableColumn.count()
        expect(colCount).toEqual(9)
    }

    async verifyEmployeelistPagination() {

        //* Verify the pagination

        await this.linkEmployeelist.click()
        await expect(this.employeenIdList.first()).toBeVisible({ timeout: 10000 })
        let rowCount = await this.tableRow.count()
        console.log(rowCount);

        if (rowCount >= 50) {

            await expect(this.pageNavigation).toBeVisible()

            let previousEmplist = await this.employeenIdList.allTextContents()
            console.log(previousEmplist);
            await this.nextList.click()

            let nextEmplist = await this.employeenIdList.allTextContents()
            expect([...nextEmplist].sort()
            ).not.toEqual([...previousEmplist].sort())
            await this.previousList.click()

            await this.employeenIdList.nth(5).waitFor({ state: "visible" })
            nextEmplist = await this.employeenIdList.allTextContents()
            console.log(nextEmplist);
            expect([...nextEmplist].sort()).toEqual([...previousEmplist].sort())

        }
    }

    async searchEmployeeUsingName() {

        let allRecordCount = await this.msgRecordFound.textContent()
        let firstName = await this.employeenFirstNameList.first().innerText()
        let lastName = await this.employeenLastNameList.first().innerText()

        await this.txtEmpname.fill(`${firstName} ${lastName}`)
        await this.btnSearch.click()

        //let allRecordCount = await this.msgRecordFound.textContent()

        await expect.poll(async () => {
            return await this.msgRecordFound.textContent();
        }).not.toEqual(allRecordCount);

        let rowCount = await this.tableRow.count()
        //console.log(rowCount);

        for (let i = 0; i < rowCount; i++) {

            expect(await this.employeenFirstNameList.nth(i).innerText()).toEqual(firstName)
            expect(await this.employeenLastNameList.nth(i).innerText()).toEqual(lastName)

        }


    }


    async searchEmployeeUsingID() {

        await this.employeenIdList.first().waitFor({ state: "visible", timeout: 10000 })

        let empID = await this.employeenIdList.first().innerText()

        await this.txtEmpId.fill(empID)
        await this.btnSearch.click()

        await expect.poll(async () => {
            return this.employeenIdList.count()
        }, { timeout: 10000 }).toEqual(1)

        expect(await this.employeenIdList.first().innerText()).toEqual(empID)

    }


    async searchEmployeeWithInvalidID() {

        await this.txtEmpId.fill("XXX")
        await this.btnSearch.click()

        await this.msgNoRecord.waitFor({
            state: "visible",
            timeout: 10000
        })

        await expect(this.msgNoRecord).toBeVisible()

        await expect(this.tableRow).not.toBeVisible({timeout:10000})

    }

    async searchEmployeeWithEmptyFields(){

        await this.txtEmpname.clear()
        await this.txtEmpId.clear()
        await this.dropDownEmpStatus.click()
        await clearDropDown(this.page)       
        // await this.dropDownInclude.click()
        // await clearDropDown(this.page) 
        await this.txtSupervisor.clear()
        await this.dropDownJobTitle.click()
        await clearDropDown(this.page) 
        await this.dropDownSubUnit.click()
        await clearDropDown(this.page) 

        let noOfRecords = await this.msgRecordFound.textContent()

        await this.btnSearch.click()

        await expect(this.table).toBeVisible({timeout:10000})
        expect(await this.msgRecordFound.textContent()).toEqual(noOfRecords)  

    }

    async resetSearch(){

        await this.txtEmpname.fill(await getRandomString(5))
        await this.txtEmpId.fill(await getRandomString(4))
        await this.dropDownEmpStatus.click()
        await selectValueFromDropDown(this.page,searchData.empStatus)
        await this.txtSupervisor.fill("XXX")
        await this.dropDownJobTitle.click()
        await selectValueFromDropDown(this.page,searchData.jobTitle)
        await this.dropDownSubUnit.click()
        await selectValueFromDropDown(this.page,searchData.subUnit)
        await this.dropDownInclude.click()
        await selectValueFromDropDown(this.page,searchData.include)

        await this.btnReset.click()

        expect(await this.txtEmpname.textContent()).toEqual("")
        expect(await this.txtEmpId.textContent()).toEqual("")
        expect(await this.dropDownEmpStatus.textContent()).toEqual("-- Select --")
        expect(await this.dropDownInclude.textContent()).toEqual(searchData.defaultInclude)
        expect(await this.txtSupervisor.textContent()).toEqual("")
        expect(await this.dropDownJobTitle.textContent()).toEqual("-- Select --")
        expect(await this.dropDownSubUnit.textContent()).toEqual("-- Select --")


        await this.employeenIdList.first().waitFor({timeout:10000})
        await expect(this.table).toBeVisible({timeout:10000})

    }


    async editEmployee(){

        await this.iconEdit.waitFor({state:"visible",timeout:10000})
        await this.iconEdit.click()
        await this.titlePersonalDetails.waitFor({state:"visible",timeout:10000})

        let firstname = await getRandomString(5)
        let middlename = await getRandomString(4)
        let lastName = await getRandomString(3)
        await this.txtboxFirstname.fill(firstname)
        await this.txtboxMiddlename.fill(middlename)
        await this.txtboxLastname.fill(lastName)
        await this.btnSave.first().click()
        await waitForLoading(this.page)
        await this.txtboxFirstname.waitFor({state:"visible",timeout:10000})
        await expect(this.txtboxFirstname).toHaveValue(firstname)
        await expect(this.txtboxMiddlename).toHaveValue(middlename)
        await expect(this.txtboxLastname).toHaveValue(lastName)

        await this.linkEmployeelist.click()
        //await waitForLoading(this.page)
        await this.employeenIdList.first().waitFor({state:"visible",timeout:10000})
        await this.txtEmpname.fill(`${firstname} ${middlename} ${lastName}`)
        await this.btnSearch.click()
        await waitForLoading(this.page)
        expect(await this.employeenFirstNameList.first().textContent()).toEqual(`${firstname} ${middlename}`)
        expect(await this.employeenLastNameList.first().textContent()).toEqual(`${lastName}`)
        
    }


    async deleteEmployee(){

        await waitForLoading(this.page)
        let count = await this.employeenIdList.count()
        let recordNo = getRandomNumber(count)
        console.log(recordNo);
        

        let deleteEmpName = `${await this.employeenFirstNameList.nth(recordNo).textContent()} ${await this.employeenLastNameList.nth(recordNo).textContent()}` 
        let deleteEmpId = await this.employeenIdList.nth(recordNo).innerText()

        await this.iconDelete.nth(recordNo).click()
        await this.btnConfirmDelete.click()

        await waitForLoading(this.page)

        await this.txtEmpname.fill(deleteEmpName)
        await this.txtEmpId.fill(deleteEmpId)

        await this.btnSearch.click()
        await waitForLoading(this.page)

        await expect(this.msgNoRecord).toBeVisible()
        await expect(this.tableRow).not.toBeVisible()      

    }

    async logout(){

        await this.userNameDropdown.click()
        await this.logoutLink.click()

        

    }

}