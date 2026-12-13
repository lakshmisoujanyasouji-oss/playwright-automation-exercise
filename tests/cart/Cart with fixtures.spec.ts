import { authTest as test, expect } from '../../fixtures/index';
 
test.describe('Cart Feature', () => {
 
    // authTest restores this worker's logged-in session (no UI login per test);
    // the cart is emptied first because the worker's account is shared by its tests
    test.beforeEach(async ({ loggedInUser, cartPage }) => {
        await cartPage.clearCart();
    });
 
    // TC007 - Add product to cart
    test('@smoke @regression TC007 - Add product to cart and verify', async ({ productsPage, cartPage }) => {
        await productsPage.goto();
        await productsPage.addFirstProductToCart();
 
        await cartPage.goto();
        await cartPage.expectCartHasItems();
 
        const itemCount = await cartPage.getCartItemCount();
        expect(itemCount).toBe(1);
 
        console.log(`✅ Product added to cart — ${itemCount} item(s) in cart`);
    });
 
    // TC008 - Verify cart shows correct product
    test('@regression TC008 - Verify cart displays added product details', async ({ productsPage, cartPage }) => {
        await productsPage.goto();
        await productsPage.addFirstProductToCart();
 
        await cartPage.goto();
        await cartPage.expectCartHasItems();
        await cartPage.expectProductInCart('Blue Top');
        await cartPage.expectCheckoutVisible();
 
        console.log(`✅ Cart displaying correct product details`);
    });
 
    // TC009 - Remove product from cart
    test('@regression TC009 - Remove product from cart and verify cart is empty', async ({ productsPage, cartPage }) => {
        await productsPage.goto();
        await productsPage.addFirstProductToCart();
 
        await cartPage.goto();
        await cartPage.expectCartHasItems();
        await cartPage.removeProduct(0);
        await cartPage.expectCartEmpty();
 
        console.log(`✅ Product removed — cart is now empty`);
    });
 
    // TC010 - Verify checkout button
    test('@regression TC010 - Verify checkout button is visible with items in cart', async ({ productsPage, cartPage }) => {
        await productsPage.goto();
        await productsPage.addFirstProductToCart();
 
        await cartPage.goto();
        await cartPage.expectCheckoutVisible();
 
        console.log(`✅ Checkout button visible with items in cart`);
    });
 
});
