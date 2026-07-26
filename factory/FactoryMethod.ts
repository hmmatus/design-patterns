export type Order = { id: string; cliente: string; total: number };
export interface Report {
  generate(orders: Order): string;
}

export class CsvReport implements Report {
  generate(order: Order): string {
    return `${order.id},${order.cliente},${order.total}`;
  }
}

export class JsonReport implements Report {
  generate(order: Order): string {
    return `{"id":"${order.id}","cliente":"${order.cliente}","total":${order.total}}`;
  }
}

export class XmlReport implements Report {
  generate(order: Order): string {
    return `<order><id>${order.id}</id><cliente>${order.cliente}</cliente><total>${order.total}</total></order>`;
  }
}
