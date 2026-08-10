import { Command } from "./Command";
import { Document } from "./Document";
export class Invoker {
  private commands: Command[] = [];
  private redoCommands: Command[] = [];

  executeCommand(command: Command, document: Document) {
    command.execute(document);
    this.redoCommands = [];
    this.commands.push(command);
  }
  undoLastCommand(document: Document) {
    const command = this.commands.pop();
    if (!command) {
      console.log("No hay comandos para deshacer");
      return;
    }
    this.redoCommands.push(command);
    command.undo(document);
  }
  redoLastCommand(document: Document) {
    const command = this.redoCommands.pop();
    if (!command) {
      console.log("No hay comandos para rehacer");
      return;
    }
    this.commands.push(command);
    command.execute(document);
  }
}
