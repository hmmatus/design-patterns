import { Publisher } from "./Publisher";
import {
  EmailSubscriber,
  LogSubscriber,
  StockSubscriber,
  WebSubscriber,
} from "./Subscriber";

export function init() {
  const emailSubscriber = new EmailSubscriber();
  const webSubscriber = new WebSubscriber();
  const stockSubscriber = new StockSubscriber();
  const publisher = new Publisher();
  const logSubscriber = new LogSubscriber();
  const subscribers = [
    emailSubscriber,
    webSubscriber,
    stockSubscriber,
    logSubscriber,
  ] as const;
  subscribers.forEach((subscriber) => {
    publisher.addSubscriber(subscriber);
  });

  return { publisher, subscribers };
}
