
import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = {
    loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({

    loggedInPage: async ({ page }, use) => {

        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder('Username')
            .fill('standard_user');

        await page.getByPlaceholder('Password')
            .fill('secret_sauce');

        await page.getByRole('button', {
            name: 'Login'
        }).click();

        await expect(page).toHaveURL(/inventory/);

        await use(page);

    }

});

export { expect };