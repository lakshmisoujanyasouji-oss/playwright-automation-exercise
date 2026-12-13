import { authTest as test, expect } from '../../fixtures/index';
import { buildUser } from '../../fixtures/userFactory';
// IUser is used internally by CheckoutPage — no need to import in spec

test.describe('Checkout Feature', () => {

    // Worker session restored by authTest; start from an empty cart with one product
    test.beforeEach(async ({ loggedInUser, cartPage, productsPage }) => {
        await cartPage.clearCart();
        await productsPage.goto();
        await productsPage.addFirstProductToCart();
    });

    // TC011 - Verify checkout page loads with address and order details
    test('@regression TC011 - Verify checkout page displays address and order details', async ({ cartPage, checkoutPage }) => {
        // Proceed to checkout
        await cartPage.goto();
        await cartPage.proceedToCheckout();

        // Verify checkout sections visible
        await checkoutPage.expectAddressVisible();
        await checkoutPage.expectOrderSectionVisible();

        console.log(`✅ Checkout page loaded with address and order details`);
    });

    // TC012 - Place order with valid payment details
    test('@smoke @regression @destructive TC012 - Place order successfully with valid payment details', async ({ cartPage, checkoutPage }) => {
        const user = buildUser();

        // Proceed to checkout
        await cartPage.goto();
        await cartPage.proceedToCheckout();

        // Add comment and place order
        await checkoutPage.addOrderComment('Automated test order — please ignore');
        await checkoutPage.placeOrder();

        // Fill payment details and confirm
        await checkoutPage.fillPaymentDetails(user);
        await checkoutPage.confirmOrder();

        // Verify order placed
        await checkoutPage.expectOrderPlaced();

        console.log(`✅ Order placed successfully`);
    });

    // TC013 - Verify order comment is accepted
    test('@regression TC013 - Verify order comment field accepts text input', async ({ page, cartPage, checkoutPage }) => {
        // Proceed to checkout
        await cartPage.goto();
        await cartPage.proceedToCheckout();

        // Add comment
        const comment = 'Test order comment for automation validation';
        await checkoutPage.addOrderComment(comment);

        // Verify comment is filled
        await expect(page.locator('textarea[name="message"]')).toHaveValue(comment);

        console.log(`✅ Order comment accepted`);
    });

    // TC014 - Verify place order button is visible on checkout
    test('@regression TC014 - Verify place order button is visible on checkout page', async ({ cartPage, checkoutPage }) => {
        // Proceed to checkout
        await cartPage.goto();
        await cartPage.proceedToCheckout();

        // Verify place order button visible
        await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 10000 });

        console.log(`✅ Place order button visible on checkout page`);
    });

});
