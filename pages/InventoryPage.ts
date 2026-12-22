import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly url = /\/inventory\.html$/;
  readonly title: Locator;
  readonly itemPrices: Locator;
  readonly itemImages: Locator;
  readonly cartBadge: Locator;
  private readonly sortSelect: Locator;
  private readonly items: Locator;
  private readonly itemNames: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.items = page.getByTestId('inventory-item');
    this.itemImages = this.items.getByRole('img');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async sortByPriceLowToHigh() {
    await this.sortSelect.selectOption({ label: 'Price (low to high)' });
  }

  async getPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async getNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getImageSources() {
    return this.itemImages.evaluateAll((images) => images.map((img) => img.getAttribute('src')));
  }

  async addToCart(name: string) {
    await this.items
      .filter({ has: this.page.getByText(name, { exact: true }) })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
