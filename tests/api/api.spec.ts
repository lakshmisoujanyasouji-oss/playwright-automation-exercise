import { test, expect } from '../../fixtures/index';
import { buildUser } from '../../fixtures/userFactory';
import type { ApiHelper } from '../../utils/apiHelper';
import {
    expectSchema,
    ProductsListSchema,
    BrandsListSchema,
    MessageSchema,
    UserDetailSchema,
} from '../../schemas/apiSchemas';

const MAX_RESPONSE_MS = Number(process.env.API_MAX_RESPONSE_MS ?? 5000);
const NOT_SUPPORTED = 'This request method is not supported.';

test.describe('API Tests', () => {

    // ── Products & Brands ─────────────────────────────────────────────────────

    // TC-API001 - GET All Products List
    test('@api @regression TC-API001 - GET All Products List', async ({ api }) => {
        const response = await api.getAllProducts();

        expect(response.status).toBe(200);
        expectSchema(ProductsListSchema, response.body);
        expect(response.durationMs).toBeLessThan(MAX_RESPONSE_MS);
        console.log(`✅ ${response.body.products.length} products returned from API in ${response.durationMs}ms`);
    });

    // TC-API002 - POST To All Products List - Not Supported
    test('@api @regression TC-API002 - POST All Products List returns 405', async ({ api }) => {
        const response = await api.postProductsList();

        expect(response.status).toBe(200);
        expect(response.body.responseCode).toBe(405);
        expect(response.body.message).toBe(NOT_SUPPORTED);
        console.log(`✅ 405 correctly returned for unsupported POST method`);
    });

    // TC-API003 - POST Search Product
    test('@api @regression TC-API003 - POST Search Product returns results', async ({ api }) => {
        const response = await api.searchProduct('top');

        expect(response.status).toBe(200);
        expectSchema(ProductsListSchema, response.body);
        console.log(`✅ Search returned ${response.body.products.length} products`);
    });

    // TC-API007 - GET All Brands List
    test('@api @regression TC-API007 - GET All Brands List', async ({ api }) => {
        const response = await api.getAllBrands();

        expect(response.status).toBe(200);
        expectSchema(BrandsListSchema, response.body);
        expect(response.durationMs).toBeLessThan(MAX_RESPONSE_MS);
        console.log(`✅ ${response.body.brands.length} brands returned from API`);
    });

    // TC-API008 - PUT To All Brands List - Not Supported
    test('@api @regression TC-API008 - PUT All Brands List returns 405', async ({ api }) => {
        const response = await api.putBrandsList();

        expect(response.body.responseCode).toBe(405);
        expect(response.body.message).toBe(NOT_SUPPORTED);
    });

    // ── Login ─────────────────────────────────────────────────────────────────

    // TC-API004 - POST Verify Login - Valid
    test('@api @smoke @regression TC-API004 - POST Verify Login with valid credentials', async ({ api }) => {
        const response = await api.verifyLogin(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );

        expect(response.status).toBe(200);
        expect(response.body.responseCode).toBe(200);
        expect(response.body.message).toBe('User exists!');
        console.log(`✅ Valid login verified via API`);
    });

    // TC-API005 - POST Verify Login - Invalid
    test('@api @regression TC-API005 - POST Verify Login with invalid credentials', async ({ api }) => {
        const response = await api.verifyLogin('invalid@test.com', 'wrongpassword');

        expect(response.status).toBe(200);
        expect(response.body.responseCode).toBe(404);
        expect(response.body.message).toBe('User not found!');
        console.log(`✅ Invalid login correctly returned 404`);
    });

    // TC-API006 - DELETE Verify Login - Not Supported
    test('@api @regression TC-API006 - DELETE Verify Login returns 405', async ({ api }) => {
        const response = await api.deleteVerifyLogin();

        expect(response.status).toBe(200);
        expect(response.body.responseCode).toBe(405);
        expect(response.body.message).toBe(NOT_SUPPORTED);
        console.log(`✅ 405 correctly returned for unsupported DELETE method`);
    });

    // ── Negative: missing parameters (data-driven) ───────────────────────────

    const missingParamCases = [
        {
            id: 'TC-API009',
            title: 'POST Search Product without search_product returns 400',
            call: (api: ApiHelper) => api.searchProductWithoutParam(),
            message: 'Bad request, search_product parameter is missing in POST request.',
        },
        {
            id: 'TC-API010',
            title: 'POST Verify Login without email returns 400',
            call: (api: ApiHelper) => api.verifyLoginWithoutEmail('anyPassword'),
            message: 'Bad request, email or password parameter is missing in POST request.',
        },
    ];

    for (const tc of missingParamCases) {
        test(`@api @regression ${tc.id} - ${tc.title}`, async ({ api }) => {
            const response = await tc.call(api);

            expectSchema(MessageSchema, response.body);
            expect(response.body.responseCode).toBe(400);
            expect(response.body.message).toBe(tc.message);
        });
    }

    // ── User Account lifecycle ───────────────────────────────────────────────

    // TC-API011 - POST Create Account, then duplicate email is rejected
    test('@api @regression TC-API011 - POST Create Account and reject duplicate email', async ({ api }) => {
        const user = buildUser();
        try {
            const created = await api.createAccount(user);
            expect(created.body.responseCode).toBe(201);
            expect(created.body.message).toBe('User created!');

            const duplicate = await api.createAccount(user);
            expect(duplicate.body.responseCode).toBe(400);
            expect(duplicate.body.message).toBe('Email already exists!');
        } finally {
            await api.deleteAccount(user.email!, user.password);
        }
    });

    // TC-API012 - GET User Detail By Email
    test('@api @regression TC-API012 - GET User Detail By Email matches created account', async ({ api, testUser }) => {
        const response = await api.getUserDetailByEmail(testUser.email);

        expectSchema(UserDetailSchema, response.body);
        expect(response.body.user).toMatchObject({
            name: testUser.name,
            email: testUser.email,
            first_name: testUser.firstName,
            last_name: testUser.lastName,
            country: testUser.country,
            city: testUser.city,
        });
    });

    // TC-API013 - PUT Update Account, change is visible via GET
    test('@api @regression TC-API013 - PUT Update Account persists changes', async ({ api, testUser }) => {
        const updated = { ...testUser, city: 'UpdatedCity', company: 'UpdatedCompany' };

        const response = await api.updateAccount(updated);
        expect(response.body.responseCode).toBe(200);
        expect(response.body.message).toBe('User updated!');

        const details = await api.getUserDetailByEmail(testUser.email);
        expect(details.body.user).toMatchObject({ city: 'UpdatedCity', company: 'UpdatedCompany' });
    });

    // TC-API014 - DELETE Account, user can no longer be found or log in
    test('@api @regression TC-API014 - DELETE Account removes the user', async ({ api, testUser }) => {
        const response = await api.deleteAccount(testUser.email, testUser.password);
        expect(response.body.responseCode).toBe(200);
        expect(response.body.message).toBe('Account deleted!');

        const details = await api.getUserDetailByEmail(testUser.email);
        expect(details.body.responseCode).toBe(404);
        expect(details.body.message).toBe('Account not found with this email, try another email!');

        const login = await api.verifyLogin(testUser.email, testUser.password);
        expect(login.body.responseCode).toBe(404);
    });

    // TC-API015 - Verify Login with a real user but wrong password
    test('@api @regression TC-API015 - POST Verify Login with wrong password returns 404', async ({ api, testUser }) => {
        const response = await api.verifyLogin(testUser.email, 'Wrong@Password1');

        expect(response.body.responseCode).toBe(404);
        expect(response.body.message).toBe('User not found!');
    });

});
