import { test } from '../../fixtures/index';

test.describe("Logout Feature", () => {
    //TC004 - smoke and regression
    test('@smoke @regression TC004 - User can logout successfully', async ({ authenticatedPage }) => {
        // authenticatedPage fixture logs in and verifies the home page

        // Step 1: Logout
        await authenticatedPage.logout();

        // Step 2: Verify user is logged out
        await authenticatedPage.expectLoggedOut();
    });
});
