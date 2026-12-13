import { test, expect } from '../../fixtures/index';

// The products page calls GET /add_to_cart/<productId> when "Add to cart" is
// clicked. These tests intercept that real network call.
test.describe('API Mocking Tests', () => {

    // TC-MOCK001 - The UI sends the right add-to-cart request
    test('@regression TC-MOCK001 - Add to cart sends the expected API request', async ({ page, productsPage }) => {
        await productsPage.goto();

        const requestPromise = page.waitForRequest(/\/add_to_cart\/\d+$/);
        await productsPage.addToCartButtons.first().click();
        const request = await requestPromise;

        expect(request.method()).toBe('GET');
        expect(request.url()).toMatch(/\/add_to_cart\/1$/);
        await expect(page.getByText('Your product has been added to cart.')).toBeVisible();
    });

    // TC-MOCK002 - Backend failure: the cart must stay empty
    test('@regression TC-MOCK002 - Failed add-to-cart API leaves the cart empty', async ({ page, productsPage, cartPage }) => {
        await page.route(/\/add_to_cart\/\d+$/, route => route.fulfill({
            status: 500,
            contentType: 'text/plain',
            body: 'Internal Server Error',
        }));

        await productsPage.goto();
        const responsePromise = page.waitForResponse(/\/add_to_cart\/\d+$/);
        await productsPage.addToCartButtons.first().click();
        expect((await responsePromise).status()).toBe(500);

        await cartPage.goto();
        await cartPage.expectCartEmpty();
    });

    // TC-MOCK003 - Mocked API data reaches the client unchanged
    test('@regression TC-MOCK003 - Mocked products API response is served to the browser', async ({ page }) => {
        const mocked = {
            responseCode: 200,
            products: [{ id: 999, name: 'Mocked Product', price: 'Rs. 999', brand: 'MockBrand',
                category: { usertype: { usertype: 'Women' }, category: 'Mock Category' } }],
        };
        await page.route('**/api/productsList', route => route.fulfill({ json: mocked }));

        await page.goto('/');
        const body = await page.evaluate(() => fetch('/api/productsList').then(r => r.json()));

        expect(body).toEqual(mocked);
    });
});
