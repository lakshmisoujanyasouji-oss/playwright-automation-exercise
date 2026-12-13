import { test } from '../../fixtures/index';
import searchData from "../../fixtures/products.json";

test.describe("Products Feature", () => {
    test.setTimeout(60000);

    searchData.searchTerms.forEach(term => {
        test(`@regression TC005 - Search for product: ${term}`, async ({ productsPage }) => {
            // Step 1: Navigate to products page
            await productsPage.goto();

             // Step 2: Scroll down to see more products
            await productsPage.scrollToProduct(term);

            // Step 3: Search for product
            await productsPage.searchProduct(term);

            // Step 4: Verify results are visible
            await productsPage.expectResultsVisible(term);
        });
    });

});
