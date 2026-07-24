import { registerStrategy } from "./registry";
import {
  DroneDelivery,
  StandartDelivery,
  ExpressDelivery,
  StoreDelivery,
} from "./StrategyDelivery";

export function init() {
  registerStrategy("standar", new StandartDelivery());
  registerStrategy("express", new ExpressDelivery());
  registerStrategy("store", new StoreDelivery());
  registerStrategy("drone", new DroneDelivery());
}
