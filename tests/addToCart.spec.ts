import { test } from '../fixtures/testFixture';
import users from '../test-data/users.json';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const boltTShirt = 'Sauce Labs Bolt T-Shirt';

test.describe('Shopping cart', () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open();
        await loginPage.login(users.validUser.username, users.validUser.password);
        await loginPage.verifySuccessfulLogin();
    });

    test('adds a single product', async ({ productsPage, cartPage }) => {
        await productsPage.verifyLoaded();
        await productsPage.addProductToCart(backpack);
        await productsPage.verifyCartCount(1);
        await productsPage.openCart();
        await cartPage.verifyLoaded();
        await cartPage.verifyProductAdded(backpack);
    });

    test('adds multiple products', async ({ productsPage, cartPage }) => {
        await productsPage.verifyLoaded();
        await productsPage.addProductToCart(backpack);
        await productsPage.addProductToCart(bikeLight);
        await productsPage.verifyCartCount(2);
        await productsPage.openCart();
        await cartPage.verifyLoaded();
        await cartPage.verifyProductAdded(backpack);
        await cartPage.verifyProductAdded(bikeLight);
    });

    test('removes a product from the cart', async ({ productsPage, cartPage }) => {
        await productsPage.verifyLoaded();
        await productsPage.addProductToCart(boltTShirt);
        await productsPage.openCart();
        await cartPage.verifyLoaded();
        await cartPage.verifyProductAdded(boltTShirt);
        await cartPage.removeProduct(boltTShirt);
        await cartPage.verifyProductRemoved(boltTShirt);
    });
});
