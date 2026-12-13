import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/index';

// Known site defects (third-party practice site — we cannot fix them).
// The tests fail on any NEW serious/critical WCAG 2 A/AA violation, and the
// full axe report is attached to every test for review.
const KNOWN_ISSUES = [
    'button-name',     // icon-only buttons without an accessible name
    'color-contrast',  // brand orange/grey text on white
    'link-name',       // icon-only links without text
    'label',           // Contact Us form field without a label (found by TC-A11Y005)
];

const pages = [
    { id: 'TC-A11Y001', name: 'Home', path: '/' },
    { id: 'TC-A11Y002', name: 'Login / Signup', path: '/login' },
    { id: 'TC-A11Y003', name: 'Products', path: '/products' },
    { id: 'TC-A11Y004', name: 'Cart', path: '/view_cart' },
    { id: 'TC-A11Y005', name: 'Contact Us', path: '/contact_us' },
];

test.describe('Accessibility (axe-core, WCAG 2 A/AA)', () => {

    for (const p of pages) {
        test(`@a11y @regression ${p.id} - ${p.name} page has no new serious accessibility violations`, async ({ page }, testInfo) => {
            await page.goto(p.path);

            const results = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa'])
                .analyze();

            await testInfo.attach('axe-results.json', {
                body: JSON.stringify(results.violations, null, 2),
                contentType: 'application/json',
            });

            const newViolations = results.violations
                .filter(v => v.impact === 'serious' || v.impact === 'critical')
                .filter(v => !KNOWN_ISSUES.includes(v.id))
                .map(v => `${v.id} (${v.impact}, ${v.nodes.length} element(s)): ${v.help}`);

            expect(newViolations, `New accessibility violations:\n${newViolations.join('\n')}`).toEqual([]);
        });
    }
});
