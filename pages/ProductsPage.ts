import { expect, type Locator, type Page } from '@playwright/test';

export class ProductsPage {
    readonly cartLink: Locator;
    readonly cartBadge: Locator;
    readonly title: Locator;

    constructor(private readonly page: Page) {
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.title = page.getByTestId('title');
    }

    private productContainer(productName: string): Locator {
        return this.page.getByTestId('inventory-item').filter({
            has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
        });
    }

    async addProductToCart(productName: string): Promise<void> {
        const product = this.productContainer(productName);
        await expect(product).toBeVisible();
        await product.getByRole('button', { name: /^add to cart$/i }).click();
        await expect(product.getByRole('button', { name: /^remove$/i })).toBeVisible();
    }

    async removeProductFromCart(productName: string): Promise<void> {
        const product = this.productContainer(productName);
        await expect(product).toBeVisible();
        await product.getByRole('button', { name: /^remove$/i }).click();
        await expect(product.getByRole('button', { name: /^add to cart$/i })).toBeVisible();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
        await expect(this.page).toHaveURL(/cart\.html/);
    }

    async verifyLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory\.html/);
        await expect(this.title).toHaveText('Products');
    }

    async verifyCartCount(count: number): Promise<void> {
        if (count === 0) {
            await expect(this.cartBadge).toBeHidden();
            return;
        }
        await expect(this.cartBadge).toHaveText(String(count));
    }
}