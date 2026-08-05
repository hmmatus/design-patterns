export class Document {
  private content = "";

  getContent() {
    return this.content;
  }

  setContent(content: string) {
    this.content = content;
  }
}
