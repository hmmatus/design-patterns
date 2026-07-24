/**
convertir este metodo en una clase strategy
type Pedido = { pesoKg: number; distanciaKm: number; esUrgente: boolean };

function calcularEnvio(pedido: Pedido, metodo: string): number {
  if (metodo === "estandar") {
    return pedido.pesoKg * 1.5 + pedido.distanciaKm * 0.2;
  } else if (metodo === "express") {
    return pedido.pesoKg * 2.5 + pedido.distanciaKm * 0.5 + 10;
  } else if (metodo === "retiroEnTienda") {
    return 0;
  }
  throw new Error("Método desconocido");
}
*/
import { availableStrategies, resolveStrategy } from "./registry";
import { Order } from "./StrategyDelivery";
import { init } from "./init";

function deliveryHandler(method: string, order: Order): number {
  const strategy = resolveStrategy(method);
  if (!strategy) throw new Error("Método desconocido");
  if (!strategy.canHandle(order))
    throw new Error("Método no puede manejar el pedido");
  return strategy.calculateDelivery(order);
}

function main() {
  init();
  const order: Order = { pesoKg: 7, distanciaKm: 5, esUrgente: false };
  for (const { method, price } of availableStrategies(order)) {
    console.log(method, price);
  }
}
main();
