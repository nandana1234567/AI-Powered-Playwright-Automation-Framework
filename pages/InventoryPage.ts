import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly sortContainer: Locator;
    readonly inventoryNames: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.sortContainer = page.locator('[data-test="product-sort-container"]');
        this.inventoryNames = page.locator('.inventory_item_name');
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    }

    async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
        await this.sortContainer.selectOption(value);
    }

    async addFirstProductToCart() {
        await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
    }

    async removeFirstProductFromCart() {
        await this.page.getByRole('button', { name: 'Remove' }).first().click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.waitFor({ state: 'visible' });
        await this.logoutLink.click();
    }
}
