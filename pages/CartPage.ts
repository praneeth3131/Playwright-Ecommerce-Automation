import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly title: Locator;

    constructor(private readonly page: Page) {
        this.checkoutButton = page.getByTestId('checkout');
        this.continueShoppingButton = page.getByTestId('continue-shopping');
        this.title = page.getByTestId('title');
    }

    private cartItem(productName: string): Locator {
        return this.page.getByTestId('inventory-item').filter({
            has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
        });
    }

    async verifyLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/cart\.html/);
        await expect(this.title).toHaveText('Your Cart');
    }

    async verifyProductAdded(productName: string): Promise<void> {
        await expect(this.cartItem(productName)).toBeVisible();
    }

    async verifyProductRemoved(productName: string): Promise<void> {
        await expect(this.cartItem(productName)).toBeHidden();
    }

    async removeProduct(productName: string): Promise<void> {
        await this.cartItem(productName).getByRole('button', { name: /remove/i }).click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
        await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    }
}