import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly placeOrderButton: Locator;
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payAndConfirmButton: Locator;
  readonly orderSuccessMessage: Locator;
  readonly orderConfirmText: Locator;
  readonly continueButton: Locator;
  readonly deliveryAddress: Locator;
  readonly commentTextArea: Locator;

  constructor(page: Page) {
    this.page = page;
    this.placeOrderButton = page.locator('a:has-text("Place Order")');
    this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('[data-qa="pay-button"]');
    this.orderSuccessMessage = page.locator('[data-qa="order-placed"]');
    this.orderConfirmText = page.locator('p:has-text("Congratulations")');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.deliveryAddress = page.locator('#address_delivery');
    this.commentTextArea = page.locator('textarea[name="message"]');
  }

  async assertOnCheckoutPage() {
    await expect(this.page).toHaveURL(/checkout/, { timeout: 15000 });
    await expect(this.deliveryAddress).toBeVisible({ timeout: 10000 });
  }

  async clickPlaceOrder() {
    await expect(this.placeOrderButton).toBeVisible({ timeout: 10000 });
    await this.placeOrderButton.click();
    await this.page.waitForURL('**/payment');
  }

  async fillPaymentDetails(payment: {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
  }) {
    await expect(this.nameOnCardInput).toBeVisible({ timeout: 10000 });
    await this.nameOnCardInput.fill(payment.nameOnCard);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvcInput.fill(payment.cvc);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
  }

  async assertPaymentFieldsFilled(payment: {
    nameOnCard: string;
    cardNumber: string;
  }) {
    await expect(this.nameOnCardInput).toHaveValue(payment.nameOnCard);
    await expect(this.cardNumberInput).toHaveValue(payment.cardNumber);
  }

  async clickPayAndConfirm() {
    await expect(this.payAndConfirmButton).toBeVisible({ timeout: 10000 });
    await this.payAndConfirmButton.click();
  }

  async assertOrderPlaced() {
    await expect(this.orderSuccessMessage).toBeVisible({ timeout: 15000 });
  }
}
