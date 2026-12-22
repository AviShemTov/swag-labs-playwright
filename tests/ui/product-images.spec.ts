import { env } from '../../config/env';
import { expect, test } from '../../fixtures/test';

const cases = [
  { user: env.users.standard, hasKnownBug: false },
  { user: env.users.problem, hasKnownBug: true },
];

for (const { user, hasKnownBug } of cases) {
  test(`each product has its own image for ${user.username}`, async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
    await expect(inventoryPage.itemImages.first()).toBeVisible();

    test.fail(hasKnownBug, 'Known bug: every product shows the same image');

    const sources = await inventoryPage.getImageSources();
    expect(new Set(sources).size).toBe(sources.length);
  });
}
