import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly completeHeader: Locator;

    constructor(private readonly page: Page) {
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.continueButton = page.getByTestId('continue');
        this.finishButton = page.getByTestId('finish');
        this.completeHeader = page.getByTestId('complete-header');
    }

    async enterFirstName(firstName: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
    }

    async enterLastName(lastName: string): Promise<void> {
        await this.lastNameInput.fill(lastName);
    }

    async enterPostalCode(postalCode: string): Promise<void> {
        await this.postalCodeInput.fill(postalCode);
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
        await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    }

    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

    async completeCustomerInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await expect(this.firstNameInput).toBeVisible();
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalCode);
        await this.continue();
    }

    async verifyOrderSuccess(): Promise<void> {
        await expect(this.page).toHaveURL(/checkout-complete\.html/);
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }
}