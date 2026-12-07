import { Locator,Page} from "@playwright/test"



export class Login {

    page : Page
    txtUserName : Locator
    txtPassword : Locator
    btnLogin : Locator
    txtFailure : Locator
    txtRequired : Locator[]
    dropdownUserIcon : Locator
    linkLogout : Locator
    menuDashboard : Locator


    constructor(page:Page){

       this.page=page
       this.txtUserName = page.getByPlaceholder("Username")
       this.txtPassword = page.locator("//input[@name='password']")
       this.btnLogin = page.getByRole("button",{name:" Login ",exact:true})
       this.txtFailure = page.getByText("Invalid credentials",{exact:true})
       this.txtRequired = [
        page.getByText("Required").first(),
        page.getByText("Required").nth(1)
       ]
       this.dropdownUserIcon = page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']")
       this.linkLogout = page.getByText("Logout",{exact:true})
       this.menuDashboard = page.locator("//h6[text()='Dashboard']")

    }

    async navigateToLoginPage(){

        await this.page.goto("https://opensource-demo.orangehrmlive.com/")
        if(this.page.url().includes("dashboard")){
            await this.dropdownUserIcon.click()
            await this.linkLogout.click()
        }

    }

    async loginToOrangeHRM(Username:string,Password:string){

        await this.txtUserName.fill(Username)
        await this.txtPassword.fill(Password)
        await this.btnLogin.click()

    }



}