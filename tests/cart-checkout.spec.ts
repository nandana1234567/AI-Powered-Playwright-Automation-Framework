
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Complete shopping cart and checkout', async ({ page }) => {

    const login = new LoginPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.open();

    await login.login('standard_user', 'secret_sauce');

    await page.getByRole('button', {
        name: 'Add to cart'
    }).first().click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await cart.openCart();

    await expect(cart.cartItems).toHaveCount(1);

    await cart.checkout();

    await checkout.enterInformation(
        'Nandana',
        'Test',
        '560001'
    );

    await expect(page).toHaveURL(/checkout-step-two/);

    await checkout.finishOrder();

    await expect(page.getByText('Thank you for your order!')).toBeVisible();

});
