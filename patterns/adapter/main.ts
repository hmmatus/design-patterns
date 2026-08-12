import { PaypalPaymentAdapter, StripePaymentAdapter } from "./PaymentAdapter";
import { PaypalGateway } from "./PaypalGateway";
import { StripeGateway } from "./StripeGateway";
import { finishPayment } from "./finishPayment";

function main() {
  const stripeGateway = new StripeGateway();
  const stripePaymentAdapter = new StripePaymentAdapter(stripeGateway);
  finishPayment(stripePaymentAdapter, 100);

  const paypalGateway = new PaypalGateway();
  const paypalPaymentAdapter = new PaypalPaymentAdapter(paypalGateway);
  finishPayment(paypalPaymentAdapter, 100);
}

main();
