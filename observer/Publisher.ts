import { Subscriber } from "./Subscriber";
export class Publisher {
  private subscribers: Subscriber[] = [];

  addSubscriber(subscriber: Subscriber) {
    this.subscribers.push(subscriber);
  }

  removeSubscriber(subscriber: Subscriber) {
    this.subscribers = this.subscribers.filter((s) => s !== subscriber);
  }

  notify({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) {
    this.subscribers.forEach((subscriber) =>
      subscriber.update({ sku, newStock, oldStock }),
    );
  }
}
