// Paypal, solo acepta dolares

export class PaypalGateway {
  pay(amountDollars: number): string | { error: string } {
    if (amountDollars <= 0) {
      return {
        error: "invalid amount",
      };
    }
    return `paypal_${Math.random().toString(36).slice(2, 8)}`;
  }
}
