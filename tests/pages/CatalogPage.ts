import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CatalogPage extends BasePage {
  readonly searchInput: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);

    this.searchInput = page.getByPlaceholder("Search products, brands...");
    this.productCards = page.locator('a[href^="/produto/"]');
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async searchProduct(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press("Enter");
  }

  async getProductCard(name: string): Promise<Locator> {
    return this.productCards.filter({
      has: this.page.getByRole("heading", { name, exact: true }),
    });
  }
}
