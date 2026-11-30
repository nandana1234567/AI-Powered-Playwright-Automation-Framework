
import { test, expect } from '../fixtures/test-fixtures';

test('Verify products using logged-in fixture', async ({ loggedInPage }) => {

    await expect(
        loggedInPage.getByText('Products')
    ).toBeVisible();

    await expect(
        loggedInPage.locator('.inventory_item')
    ).toHaveCount(6);

});