/** A partir de este codigo aplicar patron observer
 * type Producto = { sku: string; nombre: string; stock: number };

class Inventario {
  private productos = new Map<string, Producto>();

  registrar(p: Producto) {
    this.productos.set(p.sku, p);
  }

  actualizarStock(sku: string, nuevoStock: number) {
    const p = this.productos.get(sku);
    if (!p) throw new Error("SKU desconocido");
    const anterior = p.stock;
    p.stock = nuevoStock;

    // efectos secundarios acoplados a la fuerza:
    console.log(`[LOG] ${p.sku}: ${anterior} -> ${nuevoStock}`);

    if (anterior > 0 && nuevoStock === 0) {
      console.log(`[EMAIL] Avisar a compras: ${p.nombre} agotado`);
    }

    if (anterior === 0 && nuevoStock > 0) {
      console.log(`[WEB] Reactivar botón de compra de ${p.nombre}`);
    }
  }
}
 */

import { Inventory } from "./Inventory";
import { init } from "./init";
function main() {
  const { publisher, subscribers } = init();
  const inventory = new Inventory(publisher);
  inventory.actualizarStock("1234567890", 10);
  inventory.actualizarStock("1234567891", 0);
  inventory.actualizarStock("1234567892", 1000);
  publisher.removeSubscriber(subscribers[0]); //remuevo email subscriber
  console.log("Email subscriber removed");
  inventory.actualizarStock("1234567890", 10);
  inventory.actualizarStock("1234567891", 0);
  inventory.actualizarStock("1234567892", 1000);
}

main();
