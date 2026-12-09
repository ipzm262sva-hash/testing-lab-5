import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { CatalogPage } from "../pages/CatalogPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { CartDrawer } from "../components/CartDrawer";
import { authData } from "../providers/auth.data";
import { logger } from "../core/logger";

type TestFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  catalogPage: CatalogPage;
  checkoutPage: CheckoutPage;
  cartDrawer: CartDrawer;
  authenticatedPage: void;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  cartDrawer: async ({ page }, use) => {
    await use(new CartDrawer(page));
  },

  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(authData.valid.email, authData.valid.password);

    await expect(page).not.toHaveURL(/login/);

    await use();
  },

  page: async ({ page }, use) => {
    page.on("pageerror", (error) => {
      logger.error("Browser exception", { error: error.message, stack: error.stack });
    });

    page.on("request", (request) => {
      logger.http("HTTP Request", { method: request.method(), url: request.url() });
    });

    page.on("response", (response) => {
      logger.http("HTTP Response", { status: response.status(), url: response.url() });
    });

    page.on("requestfailed", (request) => {
      logger.error("HTTP Request Failed", {
        method: request.method(),
        url: request.url(),
        error: request.failure()?.errorText,
      });
    });

    await use(page);
  },
});

export { expect } from "@playwright/test";
