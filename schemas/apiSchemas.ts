import { z } from 'zod';
import { expect } from '@playwright/test';

// ─── Response Schemas ────
// Contract checks for automationexercise.com APIs: a field that disappears or
// changes type fails the test even when the status code is still 200.

export const ProductSchema = z.object({
    id: z.number(),
    name: z.string().min(1),
    price: z.string().regex(/^Rs\. \d+$/),
    brand: z.string(),
    category: z.object({
        usertype: z.object({ usertype: z.string() }),
        category: z.string(),
    }),
});

export const ProductsListSchema = z.object({
    responseCode: z.literal(200),
    products: z.array(ProductSchema).min(1),
});

export const BrandsListSchema = z.object({
    responseCode: z.literal(200),
    brands: z.array(z.object({ id: z.number(), brand: z.string().min(1) })).min(1),
});

export const MessageSchema = z.object({
    responseCode: z.number(),
    message: z.string().min(1),
});

export const UserDetailSchema = z.object({
    responseCode: z.literal(200),
    user: z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email(),
        title: z.string(),
        birth_day: z.string(),
        birth_month: z.string(),
        birth_year: z.string(),
        first_name: z.string(),
        last_name: z.string(),
        company: z.string(),
        address1: z.string(),
        address2: z.string(),
        country: z.string(),
        state: z.string(),
        city: z.string(),
        zipcode: z.string(),
    }),
});

// ─── Assertion Helper ────

export function expectSchema(schema: z.ZodTypeAny, body: unknown): void {
    const result = schema.safeParse(body);
    const issues = result.success
        ? ''
        : result.error.issues.map(i => `${i.path.join('.') || '(root)'}: ${i.message}`).join('\n');
    expect(result.success, `Schema validation failed:\n${issues}`).toBe(true);
}
