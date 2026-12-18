import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage';
import { SauceDemoInventoryPage } from '../pages/SauceDemoInventoryPage';

const DEMO_USER = process.env.SAUCE_DEMO_USER || 'standard_user';
const DEMO_PASS = process.env.SAUCE_DEMO_PASS || 'secret_sauce';

test.describe('SauceDemo — Auth & Checkout', () => {
  test('E2E-01: standard user completes checkout', async ({ page }) => {
    const login = new SauceDemoLoginPage(page);
    const inventory = new SauceDemoInventoryPage(page);

    await login.goto();
    await login.login(DEMO_USER, DEMO_PASS);
    await inventory.expectLoaded();

    await inventory.addItem('sauce-labs-backpack');
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.openCart();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Synthetic');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('55281');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });

  test('E2E-02: locked-out user sees lock error', async ({ page }) => {
    const login = new SauceDemoLoginPage(page);

    await login.goto();
    await login.login('locked_out_user', DEMO_PASS);
    await login.expectError('Sorry, this user has been locked out.');
  });

  test('E2E-03: invalid credentials show auth error', async ({ page }) => {
    const login = new SauceDemoLoginPage(page);

    await login.goto();
    await login.login('synthetic_invalid_user', 'wrong_password_123');
    await login.expectError('Username and password do not match');
  });
});
