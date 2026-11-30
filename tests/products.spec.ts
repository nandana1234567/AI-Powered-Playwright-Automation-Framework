
import { test, expect } from '@playwright/test';

test('Verify product page and product selection', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products')).toBeVisible();

    await expect(page.locator('.inventory_item')).toHaveCount(6);

    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});


test('Verify product sorting', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator('[data-test="product-sort-container"]')
        .selectOption('lohi');

    const firstProduct = page.locator('.inventory_item_name').first();

    await expect(firstProduct).toHaveText('Sauce Labs Onesie');

});
