import type { Locator, Page } from "@playwright/test";

export class CartDrawer {
  readonly dialog: Locator;

  constructor(page: Page) {
    this.dialog = page.getByRole("dialog", { name: "Cart" });
  }

  async getProduct(name: string) {
    return this.dialog.getByText(name, { exact: true });
  }

  async checkout(): Promise<void> {
    await this.dialog.getByRole("link", { name: "Checkout" }).click();
  }

  async increaseQuantity(name: string): Promise<void> {
    const product = await this.getProductRow(name);
    await product.getByRole("button", { name: "+" }).click();
  }

  async decreaseQuantity(name: string): Promise<void> {
    const product = await this.getProductRow(name);
    await product.getByRole("button", { name: "-" }).click();
  }

  async removeProduct(name: string): Promise<void> {
    const product = await this.getProductRow(name);
    await product.getByRole("button", { name: "Remove" }).click();
  }

  private async getProductRow(name: string): Promise<Locator> {
    return this.dialog.locator("div.flex.gap-3").filter({
      has: this.dialog.getByRole("link", { name, exact: true }),
    });
  }
}
