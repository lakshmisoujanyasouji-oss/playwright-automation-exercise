import { APIRequestContext, APIResponse } from '@playwright/test';
import type { IUser } from '../interfaces/IUser';

// ─── Interfaces ────
export interface ApiResponse<T = any> {
    status: number;
    body: T;
    ok: boolean;
    durationMs: number;
}

export interface ProductsResponse {
    responseCode: number;
    products: Product[];
}

export interface Product {
    id: number;
    name: string;
    price: string;
    brand?: string;
    category?: {
        usertype: { usertype: string };
        category: string;
    };
}

export interface BrandsResponse {
    responseCode: number;
    brands: Brand[];
}

export interface Brand {
    id: number;
    brand: string;
}

export interface LoginResponse {
    responseCode: number;
    message: string;
}

export type MessageResponse = LoginResponse;

export interface ApiUser {
    id: number;
    name: string;
    email: string;
    title: string;
    birth_day: string;
    birth_month: string;
    birth_year: string;
    first_name: string;
    last_name: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
}

export interface UserDetailResponse {
    responseCode: number;
    user?: ApiUser;
    message?: string;
}

// ─── API Helper Class ──────────────────────────────────────────────────────────

export class ApiHelper {

    private context: APIRequestContext;
    private baseURL: string;

   constructor(context: APIRequestContext, baseURL: string = 'https://automationexercise.com') {
    this.context = context;
    this.baseURL = baseURL;
}


    // ── Core HTTP Methods ──────────────────────────────────────────────────────

    async get<T = any>(endpoint: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
        const start = Date.now();
        const response = await this.context.get(`${this.baseURL}${endpoint}`,
            params ? { params } : undefined
        );
        return this.parseResponse<T>(response, start);
    }

    async post<T = any>(endpoint: string, formData?: Record<string, string>): Promise<ApiResponse<T>> {
        const start = Date.now();
        const response = await this.context.post(`${this.baseURL}${endpoint}`,
            formData ? { form: formData } : undefined
        );
        return this.parseResponse<T>(response, start);
    }

    async put<T = any>(endpoint: string, formData?: Record<string, string>): Promise<ApiResponse<T>> {
        const start = Date.now();
        const response = await this.context.put(`${this.baseURL}${endpoint}`,
            formData ? { form: formData } : undefined
        );
        return this.parseResponse<T>(response, start);
    }

    async delete<T = any>(endpoint: string, formData?: Record<string, string>): Promise<ApiResponse<T>> {
        const start = Date.now();
        const response = await this.context.delete(`${this.baseURL}${endpoint}`,
            formData ? { form: formData } : undefined
        );
        return this.parseResponse<T>(response, start);
    }

    // ── Products & Brands ──────────────────────────────────────────────────────

    async getAllProducts(): Promise<ApiResponse<ProductsResponse>> {
        return this.get<ProductsResponse>('/api/productsList');
    }

    async postProductsList(): Promise<ApiResponse<MessageResponse>> {
        return this.post<MessageResponse>('/api/productsList');
    }

    async getAllBrands(): Promise<ApiResponse<BrandsResponse>> {
        return this.get<BrandsResponse>('/api/brandsList');
    }

    async putBrandsList(): Promise<ApiResponse<MessageResponse>> {
        return this.put<MessageResponse>('/api/brandsList');
    }

    async searchProduct(searchTerm: string): Promise<ApiResponse<ProductsResponse>> {
        return this.post<ProductsResponse>('/api/searchProduct', {
            search_product: searchTerm
        });
    }

    async searchProductWithoutParam(): Promise<ApiResponse<MessageResponse>> {
        return this.post<MessageResponse>('/api/searchProduct');
    }

    // ── Login ──────────────────────────────────────────────────────────────────

    async verifyLogin(email: string, password: string): Promise<ApiResponse<LoginResponse>> {
        return this.post<LoginResponse>('/api/verifyLogin', { email, password });
    }

    async verifyLoginWithoutEmail(password: string): Promise<ApiResponse<LoginResponse>> {
        return this.post<LoginResponse>('/api/verifyLogin', { password });
    }

    async deleteVerifyLogin(): Promise<ApiResponse<LoginResponse>> {
        return this.delete<LoginResponse>('/api/verifyLogin');
    }

    // ── User Account ───────────────────────────────────────────────────────────

    async createAccount(user: IUser): Promise<ApiResponse<MessageResponse>> {
        return this.post<MessageResponse>('/api/createAccount', ApiHelper.toAccountForm(user));
    }

    async updateAccount(user: IUser): Promise<ApiResponse<MessageResponse>> {
        return this.put<MessageResponse>('/api/updateAccount', ApiHelper.toAccountForm(user));
    }

    async deleteAccount(email: string, password: string): Promise<ApiResponse<MessageResponse>> {
        return this.delete<MessageResponse>('/api/deleteAccount', { email, password });
    }

    async getUserDetailByEmail(email: string): Promise<ApiResponse<UserDetailResponse>> {
        return this.get<UserDetailResponse>('/api/getUserDetailByEmail', { email });
    }

    // Maps the framework's IUser to the form fields the account APIs expect
    static toAccountForm(user: IUser): Record<string, string> {
        if (!user.email) {
            throw new Error('User email is required for account APIs');
        }
        return {
            name: user.name,
            email: user.email,
            password: user.password,
            title: 'Mr',
            birth_date: user.day,
            birth_month: user.month,
            birth_year: user.year,
            firstname: user.firstName,
            lastname: user.lastName,
            company: user.company ?? '',
            address1: user.address,
            address2: user.address2 ?? '',
            country: user.country,
            zipcode: user.zipcode,
            state: user.state,
            city: user.city,
            mobile_number: user.mobile,
        };
    }

    // ── Cleanup ────────────────────────────────────────────────────────────────

    async dispose(): Promise<void> {
        await this.context.dispose();
    }

    // ── Private Helpers ────────────────────────────────────────────────────────

    private async parseResponse<T>(response: APIResponse, start: number): Promise<ApiResponse<T>> {
        const body = await response.json() as T;
        return {
            status: response.status(),
            body,
            ok: response.ok(),
            durationMs: Date.now() - start
        };
    }
}
