// Adapter
import { PaymentProcessor, StripeGateway } from "./PaymentProcessor";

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
    const result = this.stripeGateway.makeCharge(
      amountCents,
      parseInt(currency),
    );
    return {
      success: result.ok,
      transactionId: result.transaction_ref,
    };
  }
}
