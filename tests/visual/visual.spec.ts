import * as fs from 'fs';
import { Locator } from '@playwright/test';
import { test, expect } from '../../fixtures/index';

// Visual regression on stable UI regions (the full pages have rotating
// carousels, so they would never be pixel-stable). Baselines are stored per
// browser and OS; refresh them with: npm run test:visual:update
async function expectMatchesBaseline(locator: Locator, name: string): Promise<void> {
    const baseline = test.info().snapshotPath(name);
    test.skip(!!process.env.CI && !fs.existsSync(baseline),
        `No ${process.platform} baseline for ${name} yet — generate it with npm run test:visual:update on this OS`);
    await expect(locator).toHaveScreenshot(name);
}

test.describe('Visual Regression', () => {

    test('@visual @regression TC-VIS001 - Login form matches baseline', async ({ loginPage, page }) => {
        await loginPage.goto();
        await expectMatchesBaseline(page.locator('.login-form'), 'login-form.png');
    });

    test('@visual @regression TC-VIS002 - Signup form matches baseline', async ({ loginPage, page }) => {
        await loginPage.goto();
        await expectMatchesBaseline(page.locator('.signup-form'), 'signup-form.png');
    });

    test('@visual @regression TC-VIS003 - Header navigation matches baseline', async ({ page }) => {
        await page.goto('/login');
        await expectMatchesBaseline(page.locator('#header .header-middle'), 'header-nav.png');
    });

    test('@visual @regression TC-VIS004 - Brands sidebar matches baseline', async ({ productsPage, page }) => {
        await productsPage.goto();
        await expectMatchesBaseline(page.locator('.brands_products'), 'brands-sidebar.png');
    });
});
