import { PaymentProcessor } from "./PaymentProcessor";

export function finishPayment(
  procesador: PaymentProcessor,
  totalCents: number,
) {
  const r = procesador.charge(totalCents, "USD");
  if (r.success) {
    console.log(`Compra OK, transacción ${r.transactionId}`);
  } else {
    console.log("Pago rechazado");
  }
}
