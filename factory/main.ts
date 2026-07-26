/**
 * type Pedido = { id: string; cliente: string; total: number };

class ExportadorReportes {
  exportar(formato: string, pedidos: Pedido[]): string {
    let salida = "";

    // 1. cabecera (depende del formato)
    if (formato === "csv") {
      salida += "id,cliente,total\n";
    } else if (formato === "json") {
      salida += "[\n";
    } else {
      throw new Error("Formato desconocido");
    }

    // 2. filas (depende del formato)
    pedidos.forEach((p, i) => {
      if (formato === "csv") {
        salida += `${p.id},${p.cliente},${p.total}\n`;
      } else if (formato === "json") {
        const coma = i < pedidos.length - 1 ? "," : "";
        salida += `  {"id":"${p.id}","cliente":"${p.cliente}","total":${p.total}}${coma}\n`;
      }
    });

    // 3. cierre (depende del formato)
    if (formato === "json") {
      salida += "]\n";
    }

    return salida;
  }
}
 */

import {
  CsvExportReportFactory,
  ExportReportFactory,
  JsonExportReportFactory,
  XmlExportReportFactory,
} from "./ExportReports";
import { Order } from "./FactoryMethod";

const factories = new Map<string, ExportReportFactory>([
  ["csv", new CsvExportReportFactory()],
  ["json", new JsonExportReportFactory()],
  ["xml", new XmlExportReportFactory()],
]);

function exportOrders(orders: Order[], format: string) {
  const factory = factories.get(format);
  if (!factory) {
    throw new Error("Formato desconocido");
  }
  return factory.generateReport(orders);
}

function main() {
  const orders = [
    { id: "1", cliente: "Juan", total: 100 },
    { id: "2", cliente: "Maria", total: 200 },
    { id: "3", cliente: "Pedro", total: 300 },
  ];
  const result = exportOrders(orders, "csv");
  console.log(result);
  const result2 = exportOrders(orders, "json");
  console.log(result2);
  const result3 = exportOrders(orders, "xml");
  console.log(result3);
}

main();
