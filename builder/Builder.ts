import { Producto } from "./Producto";
export interface SearchBuilder {
  reset(): void;
  setTexto(texto: string): void;
  setCategoria(categoria: string): void;
  setPrecioMin(precioMin: number): void;
  setPrecioMax(precioMax: number): void;
  setSoloEnStock(soloEnStock: boolean): void;
  setOrdenarPor(ordenarPor: string): void;
  setDireccion(direccion: string): void;
  setPagina(pagina: number): void;
  setTamanoPagina(tamanoPagina: number): void;
  build(): Producto;
}

export class ProductSearchBuilder implements SearchBuilder {
  private producto!: Producto;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.producto = new Producto("", "", 0, 0, false, "precio", "asc", 1, 20);
  }

  setTexto(texto: string): void {
    this.producto.texto = texto;
  }

  setCategoria(categoria: string): void {
    this.producto.categoria = categoria;
  }

  setPrecioMin(precioMin: number): void {
    this.producto.precioMin = precioMin;
  }

  setPrecioMax(precioMax: number): void {
    this.producto.precioMax = precioMax;
  }

  setSoloEnStock(soloEnStock: boolean): void {
    this.producto.soloEnStock = soloEnStock;
  }

  setOrdenarPor(ordenarPor: string): void {
    this.producto.ordenarPor = ordenarPor;
  }

  setDireccion(direccion: string): void {
    this.producto.direccion = direccion;
  }

  setPagina(pagina: number): void {
    this.producto.pagina = pagina;
  }

  setTamanoPagina(tamanoPagina: number): void {
    this.producto.tamanoPagina = tamanoPagina;
  }

  build(): Producto {
    return this.producto;
  }
}
