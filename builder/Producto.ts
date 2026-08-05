export class Producto {
  constructor(
    public texto: string,
    public categoria: string,
    public precioMin: number,
    public precioMax: number,
    public soloEnStock: boolean,
    public ordenarPor: string,
    public direccion: string,
    public pagina: number,
    public tamanoPagina: number,
  ) {}
}
