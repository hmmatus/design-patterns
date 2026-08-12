// App interface
export interface PaymentProcessor {
  charge(
    amountCents: number,
    currency: string,
  ): {
    success: boolean;
    transactionId: string;
  };
}


