import { env } from '../../config/env';
import { loginErrorCases } from '../../data/loginErrors';
import { expect, test } from '../../fixtures/test';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid user lands on the inventory page', async ({ page, loginPage, inventoryPage }) => {
    const { username, password } = env.users.standard;
    await loginPage.login(username, password);

    await expect(page).toHaveURL(inventoryPage.url);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  for (const { title, user, error } of loginErrorCases) {
    test(title, async ({ loginPage }) => {
      await loginPage.login(user.username, user.password);

      await expect(loginPage.errorMessage).toHaveText(error);
    });
  }
});
