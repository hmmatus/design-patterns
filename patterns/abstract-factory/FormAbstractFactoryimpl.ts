import {
  Button,
  Checkbox,
  DarkInput,
  DarkButton,
  DarkCheckbox,
  Input,
  LightButton,
  LightCheckbox,
  LightInput,
  HighContrastCheckbox,
  HighContrastButton,
  HighContrastInput,
} from "./Component";
import { FormAbstractFactory } from "./FormAbstractFactory";

export class LightFormAbstractFactory implements FormAbstractFactory {
  createButton(): Button {
    return new LightButton();
  }
  createCheckbox(): Checkbox {
    return new LightCheckbox();
  }
  createInput(): Input {
    return new LightInput();
  }
}

export class DarkFormAbstractFactory implements FormAbstractFactory {
  createButton(): Button {
    return new DarkButton();
  }
  createCheckbox(): Checkbox {
    return new DarkCheckbox();
  }
  createInput(): Input {
    return new DarkInput();
  }
}

export class HighContrastFormAbstractFactory implements FormAbstractFactory {
  createButton(): Button {
    return new HighContrastButton();
  }
  createCheckbox(): Checkbox {
    return new HighContrastCheckbox();
  }
  createInput(): Input {
    return new HighContrastInput();
  }
}
