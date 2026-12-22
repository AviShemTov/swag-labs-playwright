import { env } from '../../config/env';
import { customer } from '../../data/customer';
import { expect, test } from '../../fixtures/test';

test('user buys the two cheapest products', async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await test.step('log in', async () => {
    await loginPage.goto();
    const { username, password } = env.users.standard;
    await loginPage.login(username, password);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  await test.step('sort by price, low to high', async () => {
    await expect(inventoryPage.itemPrices.first()).toBeVisible();
    const expected = (await inventoryPage.getPrices()).sort((a, b) => a - b);

    await inventoryPage.sortByPriceLowToHigh();

    await expect(inventoryPage.itemPrices).toHaveText(expected.map((p) => `$${p.toFixed(2)}`));
  });

  const cheapest = (await inventoryPage.getNames()).slice(0, 2);

  await test.step('add the two cheapest items', async () => {
    for (const name of cheapest) {
      await inventoryPage.addToCart(name);
    }
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  await test.step('verify cart contents', async () => {
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText(cheapest);
  });

  await test.step('complete checkout', async () => {
    await cartPage.checkout();
    await checkoutPage.fillDetails(customer);
    await checkoutPage.finish();
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});
