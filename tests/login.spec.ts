import { test } from '../fixtures/testFixture';
import users from '../test-data/users.json';

test.describe('Login', () => {
  test('valid user can log in', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await loginPage.verifySuccessfulLogin();
  });

  test('invalid user sees a login error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await loginPage.verifyLoginError('Username and password do not match');
  });

  test('locked user cannot log in', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    await loginPage.verifyLoginError('Sorry, this user has been locked out');
  });
});
