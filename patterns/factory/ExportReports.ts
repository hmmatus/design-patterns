import {
  CsvReport,
  JsonReport,
  Order,
  Report,
  XmlReport,
} from "./FactoryMethod";

export abstract class ExportReportFactory {
  abstract generateHeaderReport(): string;
  abstract generateFooterReport(): string;
  abstract generateBodyReport(): Report;
  abstract addSeparatorReport(index: number, length: number): string;
  generateReport(orders: Order[]): string {
    let result = this.generateHeaderReport();
    orders.forEach((order, index) => {
      result += `${this.generateBodyReport().generate(order)}${this.addSeparatorReport(index, orders.length)}`;
    });
    result += this.generateFooterReport();
    return result;
  }
}

class CsvExportReportFactory extends ExportReportFactory {
  addSeparatorReport(index: number, length: number): string {
    return "\n";
  }
  generateHeaderReport(): string {
    return "id,cliente,total\n";
  }
  generateFooterReport(): string {
    return "";
  }
  generateBodyReport(): Report {
    return new CsvReport();
  }
}

class JsonExportReportFactory extends ExportReportFactory {
  addSeparatorReport(index: number, length: number): string {
    return `${index < length - 1 ? "," : ""}\n`;
  }
  generateHeaderReport(): string {
    return "[\n";
  }
  generateFooterReport(): string {
    return "]\n";
  }
  generateBodyReport(): Report {
    return new JsonReport();
  }
}

class XmlExportReportFactory extends ExportReportFactory {
  addSeparatorReport(index: number, length: number): string {
    return "\n";
  }
  generateHeaderReport(): string {
    return "<orders>\n";
  }
  generateFooterReport(): string {
    return "</orders>\n";
  }
  generateBodyReport(): Report {
    return new XmlReport();
  }
}

export {
  CsvExportReportFactory,
  JsonExportReportFactory,
  XmlExportReportFactory,
};
