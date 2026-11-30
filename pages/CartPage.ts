
import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartButton: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartButton = page.locator('.shopping_cart_link');

        this.cartItems = page.locator('.cart_item');

        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout'
        });

    }

    async openCart() {
        await this.cartButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }

}
