export interface Subscriber {
  update: ({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) => void;
}

export class EmailSubscriber implements Subscriber {
  update({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) {
    if (oldStock > 0 && newStock === 0) {
      console.log(`[EMAIL] Avisar a compras: ${sku} agotado`);
    }
  }
}

export class WebSubscriber implements Subscriber {
  update({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) {
    if (oldStock === 0 && newStock > 0) {
      console.log(`[WEB] Reactivar botón de compra de ${sku}`);
    }
  }
}

export class StockSubscriber implements Subscriber {
  update({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) {
    if (newStock > 100) {
      console.log(`[STOCK] reabastecido ${sku}`);
    }
  }
}

export class LogSubscriber implements Subscriber {
  update({
    sku,
    newStock,
    oldStock,
  }: {
    sku: string;
    newStock: number;
    oldStock: number;
  }) {
    console.log(`[LOG] Stock actualizado: ${sku} - ${oldStock} - ${newStock}`);
  }
}
