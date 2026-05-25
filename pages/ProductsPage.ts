import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productItems: Locator;
  readonly addToCartButtons: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartButton: Locator;
  readonly modalPopup: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productItems = page.locator('.product-image-wrapper');
    this.addToCartButtons = page.locator('.product-image-wrapper .add-to-cart');
    this.continueShoppingButton = page.locator('button:has-text("Continue Shopping")');
    this.viewCartButton = page.locator('a:has-text("View Cart")').first();
    this.modalPopup = page.locator('#cartModal');
    this.productNames = page.locator('.productinfo h2');
  }

  async navigate() {
    await this.page.goto('/products');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async addProductToCart(index: number) {
    const products = await this.productItems.all();
    if (index >= products.length) {
      throw new Error(`Product index ${index} out of range. Total products: ${products.length}`);
    }
    const product = products[index];
    // Hover to reveal Add to Cart button
    await product.hover();
    await this.page.waitForTimeout(2000);
    const addBtn = product.locator('.add-to-cart').nth(1);
    
    await addBtn.click();
    await this.assertModalVisible();
  }

  async assertModalVisible() {
    await expect(this.modalPopup).toBeVisible({ timeout: 10000 });
  }

  async clickContinueShopping() {
    await expect(this.continueShoppingButton).toBeVisible({ timeout: 8000 });
    await this.continueShoppingButton.click();
    await expect(this.modalPopup).toBeHidden({ timeout: 8000 });
  }

  async clickViewCart() {
    await expect(this.viewCartButton).toBeVisible({ timeout: 8000 });
    await this.viewCartButton.click();
    await this.page.waitForURL('**/view_cart');
  }

  async getProductName(index: number): Promise<string> {
    const names = await this.productNames.all();
    const name = await names[index].textContent();
    return name?.trim() ?? '';
  }
}
