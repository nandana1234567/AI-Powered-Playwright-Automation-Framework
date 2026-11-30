
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

});

test('Verify login page title', async ({ page }) => {

    await expect(page).toHaveTitle(/Swag Labs/);

});

test('Verify login button', async ({ page }) => {

    await expect(
        page.getByRole('button', { name: 'Login' })
    ).toBeVisible();

});

test.afterEach(async ({ page }) => {

    console.log('Test execution completed');

});