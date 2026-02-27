import { expect, Page } from "@playwright/test";
import { CommonMethod } from "./commonMethod";

const classConstant =  {
    fraLogin: "xpath=//*[@data-test='login-container']",
    fraCredentialsUsername: "xpath=//*[@data-test='login-credentials']",
    fraCredentialsPassword: "xpath=//*[@data-test='login-password']",
    btnLogin: "xpath=//input[@id='login-button']",
    tfInput: "xpath=//input[@id='user-name']",
    tfPassword: "xpath=//input[@id='password']"
    }

export class LoginPage {
    readonly page: Page;
    commonMethod: CommonMethod;
    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethod(page);
    }

    async validateLoginPage() {
        await this.commonMethod.verifyUrlContains('saucedemo', 10000);

        await expect(this.page.locator(classConstant.fraLogin)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.fraCredentialsUsername)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.fraCredentialsPassword)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnLogin)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.tfInput)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.tfPassword)).toBeVisible({ timeout: 10000 });
        console.log("Login page is displayed correctly");
    }

    async retrieveCredentials(){
        const usernameListed = await this.page.locator(classConstant.fraCredentialsUsername).innerText();
        const usernames = usernameListed.split('\n').filter(line =>
            line.includes('_user')
        );

        const passwordListed = await this.page.locator(classConstant.fraCredentialsPassword).innerText();
        const passwords = passwordListed.split('\n').filter(line =>
            line.includes('_')
        );

        return { usernames, passwords };
    }

    async doLogin(username: string, password: string) {
        await this.page.fill(classConstant.tfInput, username);
        await this.page.fill(classConstant.tfPassword, password);
        await this.page.click(classConstant.btnLogin);
    }

    async verifyLoginSuccess() {
        await this.commonMethod.verifyUrlContains('inventory', 10000);
        console.log("Redirected to inventory page");
    }

}