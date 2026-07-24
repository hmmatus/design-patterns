import { registerStrategy } from "./registry";

export type Order = { pesoKg: number; distanciaKm: number; esUrgente: boolean };

export interface StrategyDelivery {
  canHandle(order: Order): boolean;
  calculateDelivery(order: Order): number;
}

export class StandartDelivery implements StrategyDelivery {
  canHandle(order: Order): boolean {
    return true;
  }
  calculateDelivery(order: Order): number {
    return order.pesoKg * 1.5 + order.distanciaKm * 0.2;
  }
}

export class ExpressDelivery implements StrategyDelivery {
  canHandle(order: Order): boolean {
    return true;
  }
  calculateDelivery(order: Order): number {
    return order.pesoKg * 2.5 + order.distanciaKm * 0.5 + 10;
  }
}

export class StoreDelivery implements StrategyDelivery {
  canHandle(order: Order): boolean {
    return true;
  }
  calculateDelivery(order: Order): number {
    return 0;
  }
}

export class DroneDelivery implements StrategyDelivery {
  canHandle(order: Order): boolean {
    return order.pesoKg < 5;
  }
  calculateDelivery(order: Order): number {
    return 25;
  }
}
