export interface Input {
  render(): string;
}

export interface Button {
  render(): string;
}

export interface Checkbox {
  render(): string;
}

export class LightButton implements Button {
  render(): string {
    return `<button class="bg-white text-black">Enviar</button>\n`;
  }
}

export class DarkButton implements Button {
  render(): string {
    return `<button class="bg-black text-white">Enviar</button>\n`;
  }
}

export class HighContrastButton implements Button {
  render(): string {
    return `<button class="bg-gray-900 text-white">Enviar</button>\n`;
  }
}

export class LightCheckbox implements Checkbox {
  render(): string {
    return `<input type="checkbox" class="border-gray-300">\n`;
  }
}

export class DarkCheckbox implements Checkbox {
  render(): string {
    return `<input type="checkbox" class="border-gray-600">\n`;
  }
}

export class HighContrastCheckbox implements Checkbox {
  render(): string {
    return `<input type="checkbox" class="border-gray-900">\n`;
  }
}

export class LightInput implements Input {
  render(): string {
    return `<input type="text" class="bg-gray-50 text-black">\n`;
  }
}

export class DarkInput implements Input {
  render(): string {
    return `<input type="text" class="bg-gray-800 text-white">\n`;
  }
}

export class HighContrastInput implements Input {
  render(): string {
    return `<input type="text" class="bg-gray-900 text-white">\n`;
  }
}
