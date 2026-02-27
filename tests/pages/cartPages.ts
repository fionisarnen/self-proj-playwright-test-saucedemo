import { expect, Page } from "@playwright/test";
import { CommonMethod } from "./commonMethod";

const classConstant =  {
    btnBurgerMenu: "xpath=//button[@id='react-burger-menu-btn']",
    lblTitlePage: "xpath=//div[text()='Swag Labs' and @class='app_logo']",
    btnCartIcon: "xpath=//*[@id='shopping_cart_container']",
    lblSubtitlePage: "xpath=//*[@data-test='title' and text()='Your Cart']",
    btnSort: "xpath=//*[@data-test='product-sort-container']",
    fraCartList: "xpath=//*[@data-test='cart-list']",
    lblCartQuantity: "xpath=//*[@data-test='cart-quantity-label']",
    lblCartDesc: "xpath=//*[@data-test='cart-desc-label']",
    lblItemOnCart: "xpath=//*[@data-test='item-quantity']",
    lblInventoryName: "xpath=//*[@data-test='inventory-item-name']",
    lblInventoryShortDesc: "xpath=//*[@data-test='inventory-item-desc']",
    lblInventoryPrice: "xpath=//*[@data-test='inventory-item-price']",
    btnRemoveFromCart: "xpath=//button[text()='Remove']",
    btnContinueShopping: "xpath=//*[@id='continue-shopping']",
    btnCheckout: "xpath=//*[@id='checkout']"

    }

export class CartPage {
    readonly page: Page;
    commonMethod: CommonMethod;
    constructor(page: Page) {
        this.page = page;
        this.commonMethod = new CommonMethod(page);
    }

    async validateMyCartPageDisplayProperly(){
        await this.commonMethod.verifyUrlContains('cart', 10000);
        console.log("Redirected to cart page");

        await expect(this.page.locator(classConstant.lblTitlePage)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnCartIcon)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblSubtitlePage)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.fraCartList)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblCartQuantity)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblCartDesc)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblItemOnCart)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblInventoryName).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblInventoryShortDesc).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.lblInventoryPrice).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnRemoveFromCart).nth(0)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnContinueShopping)).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator(classConstant.btnCheckout)).toBeVisible({ timeout: 10000 });
        console.log("Cart page is displayed correctly");

    }

    async verifyCartItem(total: number, itemName: Array<string>) {
        const totalItem = await this.page.locator(classConstant.lblItemOnCart).count();
        expect(totalItem).toEqual(total);

        if (totalItem == itemName.length) {
            for (let i = 0; i < itemName.length; i++) {
                const item = itemName[i];
                await expect(this.page.locator(classConstant.lblInventoryName).nth(i)).toHaveText(item);
                console.log(`Item ${item} is displayed on cart page`);
            }
        }
    }

    async clickCheckout() {
        await this.page.locator(classConstant.btnCheckout).click();
        console.log("Clicked on checkout button");
    }

    async verifyRedirectedToCheckoutPage() {
        await this.commonMethod.verifyUrlContains('checkout-step-one', 10000);
        console.log("Redirected to checkout page");
    }

}