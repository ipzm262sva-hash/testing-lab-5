import type { IdentificationData, ShippingData, PaymentData } from "../types/checkout.types";
import type { Page, Locator } from "@playwright/test";

import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  readonly heading: Locator;
  readonly continueButton: Locator;
  readonly backButton: Locator;
  readonly placeOrderButton: Locator;

  readonly shippingAddressHeading: Locator;
  readonly paymentMethodHeading: Locator;
  readonly reviewOrderHeading: Locator;

  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly taxIdInput: Locator;

  readonly zipCodeInput: Locator;
  readonly streetInput: Locator;
  readonly numberInput: Locator;
  readonly complementInput: Locator;
  readonly districtInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;

  readonly deliveryMethodOption: (method: string) => Locator;
  readonly paymentMethodOption: (method: string) => Locator;

  readonly cardNumberInput: Locator;
  readonly cardNameInput: Locator;
  readonly expiryInput: Locator;
  readonly cvvInput: Locator;

  readonly paymentMethodLabel: (method: string) => Locator;
  readonly orderItem: (productName: string) => Locator;

  readonly orderConfirmedHeading: Locator;
  readonly orderNumber: Locator;

  constructor(page: Page) {
    super(page);

    this.heading = page.getByRole("heading", { name: "Checkout" });
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.backButton = page.getByRole("button", { name: "Back" });
    this.placeOrderButton = page.getByRole("button", { name: "Place order" });

    this.shippingAddressHeading = page.getByRole("heading", { name: "Shipping address" });
    this.paymentMethodHeading = page.getByRole("heading", { name: "Payment method" });
    this.reviewOrderHeading = page.getByRole("heading", { name: "Review your order" });

    this.fullNameInput = page.getByLabel("Full name");
    this.emailInput = page.getByLabel("Email");
    this.phoneInput = page.getByLabel("Phone");
    this.taxIdInput = page.getByLabel("Tax ID");

    this.zipCodeInput = page.getByLabel("ZIP code");
    this.streetInput = page.getByLabel("Street");
    this.numberInput = page.getByLabel("Number");
    this.complementInput = page.getByLabel("Complement");
    this.districtInput = page.getByLabel("District");
    this.cityInput = page.getByLabel("City");
    this.stateInput = page.getByLabel("State");

    this.deliveryMethodOption = (method: string) => page.getByLabel(method);

    this.paymentMethodOption = (method: string) => page.getByRole("button", { name: method });

    this.cardNumberInput = page.getByLabel("Card number");
    this.cardNameInput = page.getByLabel("Name on card");
    this.expiryInput = page.getByLabel("Expiry");
    this.cvvInput = page.getByLabel("CVV");

    this.paymentMethodLabel = (method: string) => page.getByText(method, { exact: true });

    this.orderItem = (productName: string) => page.getByText(`1× ${productName}`, { exact: true });

    this.orderConfirmedHeading = page.getByRole("heading", { name: "Order confirmed!" });
    this.orderNumber = page.getByText(/^[A-Z]{2}-\d+$/);
  }

  async goto(): Promise<void> {
    await super.goto("/checkout");
  }

  async fillIdentification(data: IdentificationData): Promise<void> {
    await this.fullNameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
    await this.taxIdInput.fill(data.taxId);
  }

  async fillShippingAddress(data: ShippingData): Promise<void> {
    await this.zipCodeInput.fill(data.zip);
    await this.streetInput.fill(data.street);
    await this.numberInput.fill(data.number);
    await this.complementInput.fill(data.complement);
    await this.districtInput.fill(data.district);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
  }

  async selectDeliveryMethod(method: string): Promise<void> {
    await this.deliveryMethodOption(method).check();
  }

  async selectPaymentMethod(method: string): Promise<void> {
    await this.paymentMethodOption(method).click();
  }

  async fillCardDetails(data: PaymentData): Promise<void> {
    await this.cardNumberInput.fill(data.cardNumber);
    await this.cardNameInput.fill(data.cardName);
    await this.expiryInput.fill(data.expiry);
    await this.cvvInput.fill(data.cvv);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async goBack(): Promise<void> {
    await this.backButton.click();
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderButton.click();
  }
}
