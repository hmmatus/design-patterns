import { Document } from "./Document";
export abstract class Command {
  protected backup: string = "";

  constructor() {}

  abstract execute(document: Document): void;

  undo(document: Document) {
    document.setContent(this.backup);
  }
}

export class WriteCommand extends Command {
  private content: string;

  constructor(content: string) {
    super();
    this.content = content;
  }

  execute(document: Document): void {
    this.backup = document.getContent();
    document.setContent(this.backup + this.content);
  }
}

export class DeleteLastCommand extends Command {
  private position: number;

  constructor(position: number) {
    super();
    this.position = position;
  }

  execute(document: Document): void {
    this.backup = document.getContent();
    document.setContent(this.backup.slice(0, -this.position));
  }
}

export class ReplaceCommand extends Command {
  private str1: string;
  private str2: string;
  constructor(str1: string, str2: string) {
    super();
    this.str1 = str1;
    this.str2 = str2;
  }

  execute(document: Document): void {
    this.backup = document.getContent();
    document.setContent(this.backup.split(this.str1).join(this.str2));
  }
}

export class InsertToBeginningCommand extends Command {
  private content: string;

  constructor(content: string) {
    super();
    this.content = content;
  }

  execute(document: Document): void {
    this.backup = document.getContent();
    document.setContent(this.content + this.backup);
  }
}
