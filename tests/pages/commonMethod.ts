import { expect, Page } from "@playwright/test";

const classConstant =  {
}

export class CommonMethod {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async goToUrl(url:string, timeOut:number){
        try{
            await this.page.goto(url,{timeout:timeOut});
        }
        catch(e){
            throw new Error("TimeoutException : " + timeOut + "ms exceeded. ");
        }
    }

    async getAPIResponse(endpoint: string, status: number): Promise<any> {
        const response = await this.page.waitForResponse(
            resp => resp.url().includes(endpoint),
            { timeout: 20000 }
        );
        expect(response.status()).toBe(status);
        const responseBody = await response.json();
        return responseBody;
    }

    async verifyUrlContains(urlSubstring: string, timeOut: number) {
        const regex = new RegExp(`.*${urlSubstring}.*`);
        await this.page.waitForURL(regex, { timeout: timeOut , waitUntil: 'load' });
    }

}