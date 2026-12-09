export type IdentificationData = {
  name: string;
  email: string;
  phone: string;
  taxId: string;
};

export type ShippingData = {
  zip: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  deliveryMethod: string;
};

export type PaymentData = {
  method: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
};
