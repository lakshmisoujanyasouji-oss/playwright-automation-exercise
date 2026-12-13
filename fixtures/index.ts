import { test as base, expect } from '@playwright/test';
import * as path from 'path';
import { LoginPage } from '../pages/loginPage';
import { SignupPage } from '../pages/signupPage';
import { AccountPage } from '../pages/accountPage';
import { ProductsPage } from '../pages/productsPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { ApiHelper } from '../utils/apiHelper';
import { buildUser } from './userFactory';
import type { IUser } from '../interfaces/IUser';

// Third-party ad/tracking hosts: blocked to keep tests fast and stop
// full-screen ads from intercepting clicks
export const AD_HOSTS = /googlesyndication|doubleclick|googleads|adservice|fundingchoices|google-analytics|googletagmanager/;

// ─── Fixture Types ────

export type RegisteredUser = IUser & { email: string };

export type PageFixtures = {
    loginPage: LoginPage;
    signupPage: SignupPage;
    accountPage: AccountPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
};

export type AuthFixtures = {
    authenticatedPage: LoginPage;
};

export type ApiFixtures = {
    api: ApiHelper;
    testUser: RegisteredUser;
};

export type WorkerFixtures = {
    workerUser: RegisteredUser;
    workerStorageState: string;
};

// ─── Base Fixtures — Page Objects ───

export const test = base.extend<PageFixtures & AuthFixtures & ApiFixtures, WorkerFixtures>({

    // Every page blocks ads before the test touches it
    page: async ({ page }, use) => {
        await page.route(AD_HOSTS, route => route.abort());
        await use(page);
    },

    // ── Page Object Fixtures ───
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    signupPage: async ({ page }, use) => {
        const signupPage = new SignupPage(page);
        await use(signupPage);
    },

    accountPage: async ({ page }, use) => {
        const accountPage = new AccountPage(page);
        await use(accountPage);
    },

    productsPage: async ({ page }, use) => {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },

    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },

    // ── Authenticated Fixture ───
    // Logs in through the UI with the shared TEST_EMAIL account.
    // Use it for tests that end the session (e.g. logout); other logged-in
    // tests should use `authTest`, which reuses one session per worker.

    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        await expect(page).toHaveURL('https://www.automationexercise.com/', { timeout: 30000 });
        await use(loginPage);
    },

    // ── API Fixtures ───

    // Typed API client — tests never construct ApiHelper themselves
    api: async ({ request }, use) => {
        await use(new ApiHelper(request));
    },

    // A fresh account created through the API before the test and deleted
    // after it, so every test gets isolated data and leaves nothing behind
    testUser: async ({ api }, use) => {
        const user = buildUser() as RegisteredUser;
        const created = await api.createAccount(user);
        expect(created.body.responseCode, `createAccount failed: ${created.body.message}`).toBe(201);

        await use(user);

        // Tests may delete the account themselves; a 404 here is expected then
        await api.deleteAccount(user.email, user.password);
    },

    // ── Worker Fixtures — one account and one login per parallel worker ───

    workerUser: [async ({ playwright }, use) => {
        const context = await playwright.request.newContext();
        const api = new ApiHelper(context);
        const user = buildUser() as RegisteredUser;
        const created = await api.createAccount(user);
        if (created.body.responseCode !== 201) {
            throw new Error(`Worker account creation failed: ${created.body.message}`);
        }

        await use(user);

        await api.deleteAccount(user.email, user.password);
        await context.dispose();
    }, { scope: 'worker' }],

    workerStorageState: [async ({ browser, workerUser }, use, workerInfo) => {
        const file = path.resolve('playwright/.auth', `worker-${workerInfo.parallelIndex}.json`);
        const baseURL = workerInfo.project.use.baseURL;
        const context = await browser.newContext(baseURL ? { baseURL } : {});
        const page = await context.newPage();
        await page.route(AD_HOSTS, route => route.abort());

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(workerUser.email, workerUser.password);
        await expect(loginPage.logoutButton).toBeVisible({ timeout: 30000 });

        await context.storageState({ path: file });
        await context.close();
        await use(file);
    }, { scope: 'worker' }],

});

// ─── Logged-in tests: session restored from the worker's storageState ───
// Login happens once per worker instead of once per test.

export const authTest = test.extend<{ loggedInUser: RegisteredUser }>({
    storageState: ({ workerStorageState }, use) => use(workerStorageState),

    loggedInUser: async ({ workerUser, page }, use) => {
        await page.goto('/');
        await expect(page.locator('a[href="/logout"]')).toBeVisible({ timeout: 30000 });
        await use(workerUser);
    },
});

// ─── Re-export expect so tests only import from fixtures ───
export { expect, request } from '@playwright/test';
