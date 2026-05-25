import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartRows: Locator;
  readonly cartProductNames: Locator;
  readonly deleteButtons: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.cartProductNames = page.locator('#cart_info_table tbody tr td.cart_description h4 a');
    this.deleteButtons = page.locator('#cart_info_table tbody tr td.cart_delete a');
    this.proceedToCheckoutButton = page.locator('.btn.btn-default.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async navigate() {
    await this.page.goto('/view_cart');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartRows.count();
  }

  async getCartItemNames(): Promise<string[]> {
    const names: string[] = [];
    const items = await this.cartProductNames.all();
    for (const item of items) {
      const text = await item.textContent();
      names.push(text?.trim() ?? '');
    }
    return names;
  }

  async assertItemCount(expected: number) {
    await expect(this.cartRows).toHaveCount(expected, { timeout: 10000 });
  }

  async assertItemPresent(productName: string) {
    const names = await this.getCartItemNames();
    const found = names.some(n => n.toLowerCase().includes(productName.toLowerCase()));
    expect(found, `Expected "${productName}" to be in cart. Cart items: ${names.join(', ')}`).toBe(true);
  }

  async deleteItemByIndex(index: number) {
    const deleteBtns = await this.deleteButtons.all();
    if (index >= deleteBtns.length) {
      throw new Error(`Delete button index ${index} out of range`);
    }
    await deleteBtns[index].click();
    await this.page.waitForTimeout(1500);
  }

  async deleteFirstItem() {
    await this.deleteItemByIndex(0);
  }

  async clickProceedToCheckout() {
    await expect(this.proceedToCheckoutButton).toBeVisible({ timeout: 10000 });
    await this.proceedToCheckoutButton.click();
  }
}
