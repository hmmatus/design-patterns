/** class Documento {
  contenido = "";
}

class Editor {
  doc = new Documento();

  ejecutar(accion: string, ...args: string[]) {
    if (accion === "escribir") {
      this.doc.contenido += args[0];
    } else if (accion === "borrarUltimos") {
      const n = Number(args[0]);
      this.doc.contenido = this.doc.contenido.slice(0, -n);
    } else if (accion === "reemplazar") {
      this.doc.contenido = this.doc.contenido.split(args[0]).join(args[1]);
    } else {
      throw new Error("Acción desconocida");
    }
  }
}

// uso:
const ed = new Editor();
ed.ejecutar("escribir", "Hola mundo");
ed.ejecutar("borrarUltimos", "5");
ed.ejecutar("reemplazar", "Hola", "Adios"); */

import { Invoker } from "./Invoker";
import { Command, WriteCommand } from "./Command";
import { Document } from "./Document";

class Editor {
  private invoker = new Invoker();
  private document = new Document();

  execute(command: Command) {
    this.invoker.executeCommand(command, this.document);
  }

  undo() {
    this.invoker.undoLastCommand(this.document);
  }

  redo() {
    this.invoker.redoLastCommand(this.document);
  }

  getDocumentContent() {
    return this.document.getContent();
  }
}

function main() {
  const editor = new Editor();
  // Ejemplo de uso de los comandos
  // Permite deshacer y rehacer las acciones
  editor.execute(new WriteCommand("Hola"));
  console.log(editor.getDocumentContent());
  editor.execute(new WriteCommand(" mundo"));
  console.log(editor.getDocumentContent());
  editor.undo();
  console.log(editor.getDocumentContent());
  editor.redo();
  console.log(editor.getDocumentContent());
  editor.undo();
  console.log(editor.getDocumentContent());
}

main();
