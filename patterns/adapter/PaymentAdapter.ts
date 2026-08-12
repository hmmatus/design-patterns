// Adapter
import { PaymentProcessor } from "./PaymentProcessor";
import { PaypalGateway } from "./PaypalGateway";
import { StripeGateway } from "./StripeGateway";

export const STRIPE_ADAPTER_CURRENCIES = new Map<string, number>([
  ["USD", 1],
  ["EUR", 2],
  ["GBP", 3],
  ["JPY", 4],
  ["AUD", 5],
  ["CAD", 6],
  ["CHF", 7],
]);

export class StripePaymentAdapter implements PaymentProcessor {
  private stripeGateway: StripeGateway;

  constructor(stripeGateway: StripeGateway) {
    this.stripeGateway = stripeGateway;
  }
  charge(
    amountCents: number,
    currency: string,
  ): {
    success: boolean;
    transactionId: string;
  } {
    const currencyCode = STRIPE_ADAPTER_CURRENCIES.get(currency);
    const amountDollars = amountCents / 100;
    if (!currencyCode) {
      return {
        success: false,
        transactionId: "",
      };
    }
    const result = this.stripeGateway.makeCharge(amountDollars, currencyCode);
    return {
      success: result.ok,
      transactionId: result.transaction_ref,
    };
  }
}

export class PaypalPaymentAdapter implements PaymentProcessor {
  private paypalGateway: PaypalGateway;

  constructor(paypalGateway: PaypalGateway) {
    this.paypalGateway = paypalGateway;
  }

  charge(
    amountCents: number,
    currency: string,
  ): {
    success: boolean;
    transactionId: string;
  } {
    if (currency !== "USD") {
      return {
        success: false,
        transactionId: "",
      };
    }
    const result = this.paypalGateway.pay(amountCents / 100);
    return {
      success: typeof result === "string",
      transactionId: result as string,
    };
  }
}
