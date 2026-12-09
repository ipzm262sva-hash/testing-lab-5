import { test, expect } from "../fixtures/test.fixture";
import { cartData } from "../providers/cart.data";

test("add product to cart", { tag: ["@smoke", "@regression"] }, async ({ homePage, cartDrawer }) => {
  await homePage.goto();
  await homePage.addProductToCart(cartData.product.name);

  await expect(cartDrawer.dialog).toBeVisible();
  await expect(await cartDrawer.getProduct(cartData.product.name)).toBeVisible();
});
