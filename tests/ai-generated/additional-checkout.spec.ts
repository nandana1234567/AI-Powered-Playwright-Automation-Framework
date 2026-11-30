import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('locked out account shows its access error', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('locked_out_user', 'secret_sauce');

    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});

test('sort products by highest price first', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await inventory.sortBy('hilo');

    await expect(inventory.inventoryNames.first()).toHaveText('Sauce Labs Fleece Jacket');
});

test('add multiple cart items and remove one', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

    await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();
    await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    await cart.openCart();
    await expect(cart.cartItems).toHaveCount(2);

    await page.getByRole('button', { name: 'Remove' }).first().click();
    await expect(cart.cartItems).toHaveCount(1);

    await inventory.page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/inventory/);
});

test('checkout blocks continuing when required information is missing', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addFirstProductToCart();

    await cart.openCart();
    await cart.checkout();

    await checkout.continueButton.click();

    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
});

test('logout returns the user to the login page', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);

    await inventory.logout();

    await expect(login.loginButton).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
});
