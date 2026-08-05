/**
 * class BusquedaProductos {
  constructor(
    public texto: string,
    public categoria: string,
    public precioMin: number,
    public precioMax: number,
    public soloEnStock: boolean,
    public ordenarPor: string,
    public direccion: string,
    public pagina: number,
    public tamanoPagina: number
  ) {}
}

// en el código de uso:
const a = new BusquedaProductos("", "electronica", 0, 500, true, "precio", "asc", 1, 20);
const b = new BusquedaProductos("laptop", "", 0, 0, false, "", "", 1, 50);
 */

import { ProductSearchBuilder } from "./Builder";
import { ProductDirector } from "./Director";

function main() {
  const director = new ProductDirector();
  const builder = new ProductSearchBuilder();
  const product = director.constructSearchProductByCategory(
    builder,
    "electronica",
  );
  const product2 = director.constructSearchProductByText(builder, "laptop");
  console.log(product);
  console.log(product2);
}

main();
