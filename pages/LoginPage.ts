import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.usernameInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-button');
        this.errorMessage = page.getByTestId('error');
    }

    async open(): Promise<void> {
        await this.page.goto('/');
        await expect(this.loginButton).toBeVisible();
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async login(username: string, password: string): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async verifySuccessfulLogin(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory\.html/);
    }

    async verifyLoginError(message: string): Promise<void> {
        await expect(this.errorMessage).toContainText(message);
    }
}