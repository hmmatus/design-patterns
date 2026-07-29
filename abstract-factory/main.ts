/**
 * type Tema = "claro" | "oscuro";

function construirFormulario(tema: Tema): string {
  let html = "";

  // botón
  if (tema === "claro") {
    html += `<button class="bg-white text-black">Enviar</button>\n`;
  } else {
    html += `<button class="bg-black text-white">Enviar</button>\n`;
  }

  // checkbox
  if (tema === "claro") {
    html += `<input type="checkbox" class="border-gray-300">\n`;
  } else {
    html += `<input type="checkbox" class="border-gray-600">\n`;
  }

  // input
  if (tema === "claro") {
    html += `<input type="text" class="bg-gray-50 text-black">\n`;
  } else {
    html += `<input type="text" class="bg-gray-800 text-white">\n`;
  }

  return html;
}
 */

import {
  DarkFormAbstractFactory,
  HighContrastFormAbstractFactory,
  LightFormAbstractFactory,
} from "./FormAbstractFactoryimpl";
import { buildForm } from "./buildform";

const lightFormAbstractFactory = new LightFormAbstractFactory();
const darkFormAbstractFactory = new DarkFormAbstractFactory();
const highContrastFormAbstractFactory = new HighContrastFormAbstractFactory();

console.log(buildForm(lightFormAbstractFactory));
console.log(buildForm(darkFormAbstractFactory));
console.log(buildForm(highContrastFormAbstractFactory));
