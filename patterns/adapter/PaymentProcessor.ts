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

// SDK EXTERNO. No puedes editar esta clase. Su API es la que es.
export class StripeGateway {
  // el monto llega en DÓLARES (float), no en centavos
  // la moneda es un enum numérico, no un string
  // devuelve una forma completamente distinta
  makeCharge(
    amountDollars: number,
    currencyCode: number,
  ): {
    ok: boolean;
    transaction_ref: string;
    error?: string;
  } {
    const success = amountDollars > 0;
    return success
      ? {
          ok: true,
          transaction_ref: "stripe_" + Math.random().toString(36).slice(2, 8),
        }
      : { ok: false, transaction_ref: "", error: "invalid amount" };
  }
}
