import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly loggedInUsername: Locator;
  readonly loginError: Locator;
  readonly signupEmailInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.logoutLink = page.locator('a:has-text("Logout")');
    this.loggedInUsername = page.locator('li:has-text("Logged in as") b');
    this.loginError = page.locator('p:has-text("Your email or password is incorrect!")');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginSuccess(expectedUsername: string) {
    await expect(this.logoutLink).toBeVisible({ timeout: 15000 });
    await expect(this.loggedInUsername).toBeVisible();
    const usernameText = await this.loggedInUsername.textContent();
    expect(usernameText?.trim().toLowerCase()).toContain(expectedUsername.toLowerCase());
  }

  async assertLoginError() {
    await expect(this.loginError).toBeVisible({ timeout: 10000 });
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.logoutLink.isVisible();
  }
}
