import { expect, Page } from "@playwright/test";
import { CommonMethod } from "./commonMethod"; 

const classConstant =  {
    lblTitlePage: "xpath=//div[text()='Swag Labs' and @class='app_logo']",
    btnCartIcon: "xpath=//*[@id='shopping_cart_container']",
    lblSubtitlePage: "xpath=//*[@data-test='title' and text()='Products']",
    btnSort: "xpath=//*[@data-test='product-sort-container']",
    fraInventoryContainer: "xpath=//*[@class='inventory_container']",
    fraListInventory: "xpath=//*[@data-test='inventory-item']",
    lblInventoryName: "xpath=//*[@data-test='inventory-item-name']",
    lblInventoryShortDesc: "xpath=//*[@data-test='inventory-item-desc']",
    lblInventoryPrice: "xpath=//*[@data-test='inventory-item-price']",
    btnAddToCart: "xpath=//button[text()='Add to cart']",
    btnRemoveFromCart: "xpath=//button[text()='Remove']",
    btnCloseMenu: "xpath=//button[text()='Close Menu']",
    btnSidebar: (title: string) => `xpath=//*[@data-test='inventory-sidebar-link' and text()='${title}']`,
    btnSidebarMenu: (menu: string) => `xpath=//*[@data-test='about-sidebar-link' and text()='${menu}']`,
    btnBurgerMenu: "xpath=//button[@id='react-burger-menu-btn']",
    imgCartBadge: "xpath=//*[@data-test='shopping-cart-badge']"
    }

export class HomepageInventory {
    readonly page: Page;
    commonMethod: CommonMethod;
    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethod(page);
    }

    async validateInventoryPageDisplayProperly(){
        await this.commonMethod.verifyUrlContains('inventory', 10000);
        console.log("Redirected to inventory page");

        await expect(this.page.locator(classConstant.lblTitlePage)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnCartIcon)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblSubtitlePage)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnSort)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.fraInventoryContainer)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.fraListInventory).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnCloseMenu)).toBeVisible({ timeout: 10000 });

        await expect(this.page.locator(classConstant.lblInventoryName).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblInventoryShortDesc).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblInventoryPrice).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnAddToCart).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnBurgerMenu)).toBeVisible({ timeout: 10000 });
        console.log("Inventory page is displayed correctly");

    }

    async validateInventoryItems() {
        const inventoryItems = this.page.locator(classConstant.fraListInventory);
        const itemCount = await inventoryItems.count();
        const inventoryNames: string[] = [];
        for (let i = 0; i < itemCount; i++) {
            await expect(inventoryItems.nth(i)).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator(classConstant.lblInventoryName).nth(i)).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator(classConstant.lblInventoryShortDesc).nth(i)).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator(classConstant.lblInventoryPrice).nth(i)).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator(classConstant.btnAddToCart).nth(i)).toBeVisible({ timeout: 10000 });

            //retrieve inventory name
            const inventoryName = await this.page.locator(classConstant.lblInventoryName).nth(i).innerText();
            console.log(`Inventory Name for item ${i}: ${inventoryName}`);

            //store in array
            inventoryNames.push(inventoryName);

        }
        console.log("All inventory items are displayed correctly");
        return inventoryNames;
    }

    async addItemToCart(itemName: string) {
        const inventoryItems = this.page.locator(classConstant.fraListInventory);
        const itemCount = await inventoryItems.count();

        await expect(this.page.locator(classConstant.imgCartBadge)).toBeHidden({ timeout: 10000 });

        for (let i = 0; i < itemCount; i++) {
            const inventoryName = await this.page.locator(classConstant.lblInventoryName).nth(i).innerText();
            if (inventoryName === itemName) {
                await this.page.locator(classConstant.btnAddToCart).nth(i).click();
                console.log(`Added item to cart: ${inventoryName}`);

                await expect(this.page.locator(classConstant.imgCartBadge)).toBeVisible({ timeout: 10000 });
                expect(await this.page.locator(classConstant.imgCartBadge).textContent()).toEqual('1');
                console.log('Cart badge is visible');

                await expect(this.page.locator(classConstant.btnRemoveFromCart).nth(0)).toBeVisible({ timeout: 10000 });
                console.log('Button Remove From Cart is visible');
                break;
            }
        }
    }

    async clickCartIcon() {
        await this.page.locator(classConstant.btnCartIcon).click();
        console.log("Clicked on cart icon");
    }

    async clickBurgerMenu() {
        await this.page.locator(classConstant.btnBurgerMenu).click();
        console.log("Clicked on burger menu");
    }

    async verifyNavigationMenuDisplay(){
        let menuItems = ['About', 'Logout', 'Reset App State'];
        await this.page.locator(classConstant.btnSidebar("All Items")).isVisible({ timeout: 10000 });
        for (const menu of menuItems) {
            await this.page.locator(classConstant.btnSidebarMenu(menu)).isVisible({ timeout: 10000 });
        }
    }

    async goToMenu(pageName: string) {
        await this.page.locator(classConstant.btnSidebarMenu(pageName)).click();
        console.log(`Navigated to ${pageName} menu`);

        await this.page.waitForURL(`https://saucelabs.com/`, { timeout: 30000 ,waitUntil: 'domcontentloaded'})
        console.log(`Redirected to ${pageName} page`);
    }

}