import { test, expect } from '@playwright/test';

test.describe('Demoblaze — Catalog & Cart Smoke Suite', () => {
  test('SMOKE-01: Landing page renders navbar, categories, and product cards', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');

    await expect(page.locator('#nava')).toContainText('PRODUCT STORE');
    await expect(page.locator('#cat')).toHaveText('CATEGORIES');
    await expect(page.locator('#tbodyid .card').first()).toBeVisible();
  });

  test('SMOKE-02: Category filter displays Monitors products', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');

    await page.getByRole('link', { name: 'Monitors' }).click();
    await expect(page.locator('#tbodyid .card-title')).toContainText(['Apple monitor 24']);
  });
});
