import { Publisher } from "./Publisher";

export type Producto = { sku: string; nombre: string; stock: number };

export class Inventory {
  private productos = new Map<string, Producto>([
    ["1234567890", { sku: "1234567890", nombre: "Producto 1", stock: 10 }],
    ["1234567891", { sku: "1234567891", nombre: "Producto 2", stock: 20 }],
    ["1234567892", { sku: "1234567892", nombre: "Producto 3", stock: 30 }],
    ["1234567893", { sku: "1234567893", nombre: "Producto 4", stock: 40 }],
    ["1234567894", { sku: "1234567894", nombre: "Producto 5", stock: 50 }],
    ["1234567895", { sku: "1234567895", nombre: "Producto 6", stock: 60 }],
    ["1234567896", { sku: "1234567896", nombre: "Producto 7", stock: 70 }],
    ["1234567897", { sku: "1234567897", nombre: "Producto 8", stock: 80 }],
    ["1234567898", { sku: "1234567898", nombre: "Producto 9", stock: 90 }],
    ["1234567899", { sku: "1234567899", nombre: "Producto 10", stock: 100 }],
  ]);
  private publisher: Publisher;
  constructor(publisher: Publisher) {
    this.publisher = publisher;
  }
  registrar(p: Producto) {
    this.productos.set(p.sku, p);
  }

  actualizarStock(sku: string, nuevoStock: number) {
    const p = this.productos.get(sku);
    if (!p) throw new Error("SKU desconocido");
    const oldStock = p.stock;
    p.stock = nuevoStock;
    this.publisher.notify({ sku, newStock: nuevoStock, oldStock });
  }
}
