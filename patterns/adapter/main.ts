/* Esta es TU interfaz. Todo tu sistema la usa. No la vas a cambiar.
interface ProcesadorPago {
  cobrar(montoCentavos: number, moneda: string): { exito: boolean; idTransaccion: string };
}

// Tu código de negocio depende solo de la interfaz, no de proveedores concretos:
function finalizarCompra(procesador: ProcesadorPago, totalCentavos: number) {
  const r = procesador.cobrar(totalCentavos, "USD");
  if (r.exito) {
    console.log(`Compra OK, transacción ${r.idTransaccion}`);
  } else {
    console.log("Pago rechazado");
  }
}

// SDK EXTERNO. No puedes editar esta clase. Su API es la que es.
class StripeGateway {
  // el monto llega en DÓLARES (float), no en centavos
  // la moneda es un enum numérico, no un string
  // devuelve una forma completamente distinta
  makeCharge(amountDollars: number, currencyCode: number): {
    ok: boolean;
    transaction_ref: string;
    error?: string;
  } {
    const success = amountDollars > 0;
    return success
      ? { ok: true, transaction_ref: "stripe_" + Math.random().toString(36).slice(2, 8) }
      : { ok: false, transaction_ref: "", error: "invalid amount" };
  }
}
*/

import { StripePaymentAdapter } from "./PaymentAdapter";
import { StripeGateway } from "./PaymentProcessor";

function main() {
  const stripeGateway = new StripeGateway();
  const stripePaymentAdapter = new StripePaymentAdapter(stripeGateway);
  const result = stripePaymentAdapter.charge(100, "USD");
  console.log(result);
}

main();
