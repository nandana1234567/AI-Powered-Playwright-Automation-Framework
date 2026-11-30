
import { test, expect } from '@playwright/test';

test('Verify successful login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
        .fill('standard_user');

    await page.getByPlaceholder('Password')
        .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' })
        .click();

    await expect(page).toHaveURL(/inventory/);

    await expect(page.getByText('Products')).toBeVisible();

});


test('Verify invalid login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
        .fill('wrong_user');

    await page.getByPlaceholder('Password')
        .fill('wrong_password');

    await page.getByRole('button', { name: 'Login' })
        .click();

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();

});

