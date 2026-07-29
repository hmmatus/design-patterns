import { Button, Checkbox, Input } from "./Component";

export interface FormAbstractFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
  createInput(): Input;
}
