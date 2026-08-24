import { test } from '../fixtures/testFixture';
import users from '../test-data/users.json';

const product = 'Sauce Labs Backpack';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await loginPage.verifySuccessfulLogin();
    await productsPage.verifyLoaded();
    await productsPage.addProductToCart(product);
    await productsPage.openCart();
  });

  test('completes a purchase flow', async ({ cartPage, checkoutPage }) => {
    await cartPage.verifyLoaded();
    await cartPage.verifyProductAdded(product);
    await cartPage.checkout();
    await checkoutPage.completeCustomerInformation(
      users.customer.firstName,
      users.customer.lastName,
      users.customer.postalCode,
    );
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();
  });

  test('shows the order confirmation after finishing an order', async ({ cartPage, checkoutPage }) => {
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutPage.completeCustomerInformation(
      users.customer.firstName,
      users.customer.lastName,
      users.customer.postalCode,
    );
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();
  });
});
