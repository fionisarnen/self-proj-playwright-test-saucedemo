# playwright-test

## How to Upgrade Playwright Version to the latest : 
1. run this command `npm i @playwright/test@latest`
2. the package-lock.json and package.json version will upgrade, then
3. run `npx playwright install` to update the browser (please refer to this link [github playwright issue](https://github.com/microsoft/playwright/issues/12179))

## How to run 

# Run per test suite
1. Using play button on test.describe `Sauce Labs E2E Test`
2. Using terminal by `npx playwright test -g "Sauce Labs E2E Test" --headed`

# Run per test case
1. Using play button inside test.describe  `Sauce Labs E2E Test` >> test file (e.g:`User successfully add Sauce Labs Backpack product to Cart`)
2. Using terminal by `npx playwright test -g "User successfully add Sauce Labs Backpack product to Cart" --headed`