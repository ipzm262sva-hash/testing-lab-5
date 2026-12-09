import { test, expect } from "../fixtures/test.fixture";
import { checkoutData } from "../providers/checkout.data";

test(
  "complete checkout",
  { tag: ["@smoke", "@regression"] },
  async ({ page, authenticatedPage, homePage, cartDrawer, checkoutPage }) => {
    await homePage.goto();
    await homePage.addProductToCart(checkoutData.product.name);

    await expect(cartDrawer.dialog).toBeVisible();
    await cartDrawer.checkout();

    await expect(page).toHaveURL(/\/checkout/);
    await expect(checkoutPage.heading).toBeVisible();

    await checkoutPage.fillIdentification(checkoutData.identification);
    await checkoutPage.continue();

    await expect(checkoutPage.shippingAddressHeading).toBeVisible();

    await checkoutPage.fillShippingAddress(checkoutData.shipping);
    await checkoutPage.selectDeliveryMethod(checkoutData.shipping.deliveryMethod);
    await checkoutPage.continue();

    await expect(checkoutPage.paymentMethodHeading).toBeVisible();

    await checkoutPage.selectPaymentMethod(checkoutData.payment.method);
    await checkoutPage.fillCardDetails(checkoutData.payment);
    await checkoutPage.continue();

    await expect(checkoutPage.paymentMethodLabel(checkoutData.payment.method)).toBeVisible();
    await expect(checkoutPage.orderItem(checkoutData.product.name)).toBeVisible();

    await checkoutPage.placeOrder();

    await expect(page).toHaveURL(/\/pedido\/confirmado/);
    await expect(checkoutPage.orderConfirmedHeading).toBeVisible();
    await expect(checkoutPage.orderNumber).toBeVisible();
  },
);
