import test, { expect } from "@playwright/test";
import { CartPage } from "../../pages/CartPage";
import { CheckoutPage } from "../../pages/CheckoutPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { LoginPage } from "../../pages/LoginPage";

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

    await expect(page).toHaveURL(/checkout-step-one/);

    await expect(checkout.continueButton).toBeVisible();

    await checkout.continueButton.click();

    await expect(checkout.errorMessage).toBeVisible({
        timeout: 10000
    });

    await expect(checkout.errorMessage).toContainText(
        'First Name is required'
    );
});
