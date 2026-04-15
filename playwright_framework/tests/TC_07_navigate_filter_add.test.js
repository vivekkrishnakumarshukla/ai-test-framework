import test from '../testFixtures/fixture';
import { expect } from '@playwright/test';
import fs from 'fs';

const testData = JSON.parse(fs.readFileSync(`./data/users.json`, `utf-8`));

import {
    baseUrl,
    title,
    landingPageUrl,
    yourCartUrl,
    checkoutYourInformationUrl,
    checkoutOverviewUrl,
    checkoutCompleteUrl,
    fleeceJacket
} from '../config';

test.describe('Checkout Workflow Test', () => {
    test('Standard User Checkout', async ({
        loginPage,
        productsPage,
        yourCartPage,
        checkoutYourInformationPage,
        checkoutOverviewPage,
        checkoutCompletePage
    }) => {
        await test.step(`Login to App as a Standard user`, async () => {
            await loginPage.openApp();
            await loginPage.loginAsStandardUser();
        });

        await test.step(`Verify landing page logo+title+image+url visible`, async () => {
            await productsPage.verifyProductsPageLogoVisible();
            await productsPage.verifyProductsPageTitleVisible();
            expect(await productsPage.getUrl()).toContain(landingPageUrl);
        });

        await test.step(`Select the product sort container option as “Price (high to low)” and verify the list sorted order`, async () => {
            await productsPage.selectHighToLowFromDropDown();
            const firstItem = await productsPage.getFirstItemFromInventory();
            expect(firstItem).toContain(fleeceJacket);
        });

        await test.step(`Click on add to cart button to select the item and check the item count of shopping cart`, async () => {
            await productsPage.clickAddToCart();
            await productsPage.shoppingCartCount();
        });

        await test.step(`Click on shopping cart link and verify user is navigated to Your Cart page`, async () => {
            await productsPage.clickShoppingCartLink();
            expect(await yourCartPage.getTitle()).toBe(title);
            expect(await yourCartPage.getUrl()).toBe(yourCartUrl);
        });

        await test.step(`Click on Checkout button`, async () => {
            await yourCartPage.clickCheckoutBtn();
            expect(await checkoutYourInformationPage.getUrl()).toBe(checkoutYourInformationUrl);
        });

        await test.step(`Fill in Firstname, Lastname and postal code`, async () => {
            await checkoutYourInformationPage.typeFirstName();
            await checkoutYourInformationPage.typeLastName();
            await checkoutYourInformationPage.typePostalCode();
            await checkoutYourInformationPage.clickContinueBtn();
            expect(await checkoutYourInformationPage.getUrl()).toBe(checkoutOverviewUrl);
        });

        await test.step(`Click on Finish Button and check whether User is navigated to Checkout:Complete page`, async () => {
            await checkoutOverviewPage.clickFinishBtn();
            expect(await checkoutCompletePage.getUrl()).toBe(checkoutCompleteUrl);
        }); 
    });
});