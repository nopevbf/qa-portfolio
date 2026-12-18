import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage';
import { SauceDemoInventoryPage } from '../pages/SauceDemoInventoryPage';

// Publicly documented SauceDemo demo credentials (non-confidential)
const DEMO_USER = process.env.SAUCE_DEMO_USER || 'standard_user';
const DEMO_PASS = process.env.SAUCE_DEMO_PASS || 'secret_sauce';

test.describe('SauceDemo — Authentication & Checkout E2E (POM)', () => {
  test('E2E-01: Valid user can add item to cart and complete checkout with synthetic data', async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);
    const inventoryPage = new SauceDemoInventoryPage(page);

    await loginPage.goto();
    await loginPage.login(DEMO_USER, DEMO_PASS);
    await inventoryPage.expectLoaded();

    await inventoryPage.addItemBySlug('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await page.locator('[data-test="checkout"]').click();

    // 100% synthetic checkout details
    await page.locator('[data-test="firstName"]').fill('Synthetic');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('55281');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });

  test('E2E-02: Locked-out demo account is blocked with clear validation error', async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);

    await loginPage.goto();
    await loginPage.login('locked_out_user', DEMO_PASS);
    await loginPage.expectErrorMessage('Sorry, this user has been locked out.');
  });

  test('E2E-03: Invalid credentials display authentication error message', async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);

    await loginPage.goto();
    await loginPage.login('synthetic_invalid_user', 'wrong_password_123');
    await loginPage.expectErrorMessage('Username and password do not match');
  });
});
