import { test, expect } from '@playwright/test';
import { CommonMethod } from '../pages/commonMethod';
import { LoginPage } from '../pages/loginPage';
import { HomepageInventory } from '../pages/homepageInventory';
import { CartPage } from '../pages/cartPages'; 

var url = 'https://www.saucedemo.com/';

test.describe('Sauce Labs E2E Test', () => {

  test('User successfully add Sauce Labs Backpack product to Cart', async ({ page }) => {
    let product= 'Sauce Labs Backpack';
    let commonMethod = new CommonMethod(page);
    let loginPage = new LoginPage(page);
  let inventoryPage = new HomepageInventory(page);
  let cartPage = new CartPage(page);

  await commonMethod.goToUrl(url,10000);
  await loginPage.validateLoginPage();
  const { usernames, passwords } = await loginPage.retrieveCredentials();
  console.log(usernames, passwords);
  console.log("Credentials retrieved successfully");

  await loginPage.doLogin(usernames[0], passwords[0]);
  await loginPage.verifyLoginSuccess();

  await inventoryPage.validateInventoryPageDisplayProperly();
  const inventoryNames = await inventoryPage.validateInventoryItems();

  for (const name of inventoryNames) {
    expect(name).toContain(product);
    break;
  }
  
  await inventoryPage.addItemToCart(product);
  await inventoryPage.clickCartIcon();
  await cartPage.validateMyCartPageDisplayProperly();
  await cartPage.verifyCartItem(1,[product]);
  await cartPage.clickCheckout();
  await cartPage.verifyRedirectedToCheckoutPage();
  console.log("Test case executed successfully");

});

test('User successfully add Sauce Labs Fleece Jacket product to Cart', async ({ page }) => {
  let product= 'Sauce Labs Fleece Jacket';
  let commonMethod = new CommonMethod(page);
  let loginPage = new LoginPage(page);
  let inventoryPage = new HomepageInventory(page);
  let cartPage = new CartPage(page);

  await commonMethod.goToUrl(url,10000);
  await loginPage.validateLoginPage();
  const { usernames, passwords } = await loginPage.retrieveCredentials();
  console.log(usernames, passwords);
  console.log("Credentials retrieved successfully");

  await loginPage.doLogin(usernames[0], passwords[0]);
  await loginPage.verifyLoginSuccess();

  await inventoryPage.validateInventoryPageDisplayProperly();
  const inventoryNames = await inventoryPage.validateInventoryItems();

  for (const name of inventoryNames) {
    if (name === product) {
      console.log(`Product ${product} is found in inventory`);
      await inventoryPage.addItemToCart(product);
      break;
    }
  }
  
  await inventoryPage.clickCartIcon();
  await cartPage.validateMyCartPageDisplayProperly();
  await cartPage.verifyCartItem(1,[product]);
  await cartPage.clickCheckout();
  await cartPage.verifyRedirectedToCheckoutPage();
  console.log("Test case executed successfully");

});

test('User successfully navigate to About page', async ({ page }) => {
  let commonMethod = new CommonMethod(page);
  let loginPage = new LoginPage(page);
  let inventoryPage = new HomepageInventory(page);

  await commonMethod.goToUrl(url,10000);
  await loginPage.validateLoginPage();
  const { usernames, passwords } = await loginPage.retrieveCredentials();
  console.log(usernames, passwords);
  console.log("Credentials retrieved successfully");

  await loginPage.doLogin(usernames[0], passwords[0]);
  await loginPage.verifyLoginSuccess();

  await inventoryPage.validateInventoryPageDisplayProperly();
  await inventoryPage.clickBurgerMenu();
  await inventoryPage.verifyNavigationMenuDisplay();
  await inventoryPage.goToMenu('About');

  console.log("Test case executed successfully");

});

});
