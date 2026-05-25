import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly logoutLink: Locator;
  readonly loggedInUsername: Locator;
  readonly cartLink: Locator;
  readonly productsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutLink = page.locator('a:has-text("Logout")');
    this.loggedInUsername = page.locator('li:has-text("Logged in as") b');
    this.cartLink = page.locator('a:has-text(" Cart")');
    this.productsLink = page.locator('a:has-text("Products")').first();
  }

  async navigate() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async assertUserLoggedIn(expectedUsername: string) {
    await expect(this.loggedInUsername).toBeVisible({ timeout: 15000 });
    const text = await this.loggedInUsername.textContent();
    expect(text?.trim().toLowerCase()).toContain(expectedUsername.toLowerCase());
  }

  async assertLogoutVisible() {
    await expect(this.logoutLink).toBeVisible({ timeout: 10000 });
  }

  async goToProducts() {
    await this.productsLink.click();
    await this.page.waitForURL('**/products');
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForURL('**/view_cart');
  }
}
