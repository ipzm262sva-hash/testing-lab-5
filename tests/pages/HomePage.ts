import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);

    this.productCards = page.locator('a[href^="/produto/"]');
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async addProductToCart(name: string): Promise<void> {
    const productCard = this.productCards.filter({
      has: this.page.getByRole("heading", { name, exact: true }),
    });

    await productCard.getByRole("button", { name: "Add to cart" }).click();
  }
}
