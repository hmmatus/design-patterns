import { Order, StrategyDelivery } from "./StrategyDelivery";

const registry = new Map<string, StrategyDelivery>();

export function registerStrategy(name: string, strategy: StrategyDelivery) {
  registry.set(name, strategy);
}

export function resolveStrategy(name: string) {
  return registry.get(name);
}

export function availableStrategies(
  order: Order,
): { method: string; price: number }[] {
  const result = Array.from(registry.entries());
  console.log("🚀 ~ availableStrategies ~ result:", result);

  return result
    .map(([method, strategy]) =>
      strategy.canHandle(order)
        ? { method, price: strategy.calculateDelivery(order) }
        : null,
    )
    .filter((el): el is { method: string; price: number } => el !== null);
}
