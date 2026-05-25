import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import testData from '../data/testData.json';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';



const user = testData.users[0];
const products = testData.products;
const payment = testData.payment;

test.describe('Login Tests', () => {

  test('TC_01: Login with valid credentials and validate username', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.assertUserLoggedIn(user.username);
    await homePage.assertLogoutVisible();
  });

  test('TC_02: Add 3 items to cart from JSON', async ({ page }) => {
      const productsPage = new ProductsPage(page);
  
      await productsPage.navigate();
      await expect(page).toHaveURL(/products/);
  
      for (let i = 0; i < products.length; i++) {
        const product = products[i];
        await productsPage.addProductToCart(product.index);
        await productsPage.assertModalVisible();
  
        if (i < products.length - 1) {
          // Click Continue Shopping for all except the last item
          await productsPage.clickContinueShopping();
          console.log(`Added product [${product.name}] and clicked Continue Shopping`);
        } else {
          // On the last item, go to cart
          await productsPage.clickViewCart();
          console.log(` Added product [${product.name}] and clicked View Cart`);
        }
      }
  
      await expect(page).toHaveURL(/view_cart/);
  
      const cartPage = new CartPage(page);
      await cartPage.assertItemCount(products.length);
  
      const cartNames = await cartPage.getCartItemNames();
      expect(cartNames.length).toBe(products.length);
      console.log(` Cart has ${cartNames.length} items: ${cartNames.join(', ')}`);
    });

     test('TC_03: Delete first item (from JSON) and validate cart has 2 items', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.navigate();
        const cartPageItems = new CartPage(page);
        await cartPageItems.navigate();
    
        const cartPage = new CartPage(page);
        await cartPage.assertItemCount(3);
    
        // The first product in JSON is getting deleted
        const firstProductInJson = products[0];
        console.log(`Deleting first JSON product: ${firstProductInJson.name}`);
    
        await cartPage.deleteFirstItem();
     
        await cartPage.assertItemCount(2);
        console.log(` Cart now has 2 items after deleting "${firstProductInJson.name}"`);
      });

       test('TC_04: Checkout and place order', async ({ page }) => {
          const productsPage = new ProductsPage(page);
          await productsPage.navigate();
          const cartPage = new CartPage(page);
          await cartPage.navigate();
      
          await cartPage.assertItemCount(2);
      
          await cartPage.clickProceedToCheckout();
      
          const checkoutPage = new CheckoutPage(page);
          await checkoutPage.assertOnCheckoutPage();
      
          // Place order
          await checkoutPage.clickPlaceOrder();
          await expect(page).toHaveURL(/payment/);
      
          // Fill payment details
          await checkoutPage.fillPaymentDetails(payment);
          await checkoutPage.assertPaymentFieldsFilled({
            nameOnCard: payment.nameOnCard,
            cardNumber: payment.cardNumber,
          });
      
          // Pay and confirm
          await checkoutPage.clickPayAndConfirm();
          await checkoutPage.assertOrderPlaced();
          console.log(' Order placed successfully!');
        });
   
});
