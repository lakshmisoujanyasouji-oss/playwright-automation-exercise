import { test, expect } from '../../fixtures/index';

// Hybrid tests: set up data through the API (fast, reliable), verify through the UI
test.describe('API + UI Hybrid', () => {

    // TC-HYB001 - User created via API can log in via UI
    test('@hybrid @regression TC-HYB001 - User created via API can log in through the UI', async ({ testUser, loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login(testUser.email, testUser.password);

        await expect(page.getByText(`Logged in as ${testUser.name}`)).toBeVisible({ timeout: 30000 });
        await expect(loginPage.logoutButton).toBeVisible();
    });

    // TC-HYB002 - User deleted via API can no longer log in via UI
    test('@hybrid @regression TC-HYB002 - User deleted via API cannot log in through the UI', async ({ testUser, api, loginPage }) => {
        const deleted = await api.deleteAccount(testUser.email, testUser.password);
        expect(deleted.body.responseCode).toBe(200);

        await loginPage.goto();
        await loginPage.login(testUser.email, testUser.password);

        await expect(loginPage.errorMessage).toBeVisible({ timeout: 10000 });
    });

});
