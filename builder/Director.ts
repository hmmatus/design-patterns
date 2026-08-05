import { ProductSearchBuilder } from "./Builder";

export class ProductDirector {
  constructSearchProductByCategory(
    builder: ProductSearchBuilder,
    category: string,
  ) {
    builder.reset();
    builder.setTexto("");
    builder.setCategoria(category);
    builder.setPrecioMin(0);
    builder.setPrecioMax(0);
    builder.setSoloEnStock(false);
    builder.setOrdenarPor("precio");
    builder.setDireccion("asc");
    builder.setPagina(1);
    builder.setTamanoPagina(20);
    return builder.build();
  }

  constructSearchProductByText(builder: ProductSearchBuilder, text: string) {
    builder.reset();
    builder.setTexto(text);
    builder.setCategoria("");
    builder.setPrecioMin(0);
    builder.setPrecioMax(0);
    builder.setSoloEnStock(false);
    builder.setOrdenarPor("precio");
    builder.setDireccion("asc");
    builder.setPagina(1);
    builder.setTamanoPagina(20);
    return builder.build();
  }
}
