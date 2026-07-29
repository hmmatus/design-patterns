import { FormAbstractFactory } from "./FormAbstractFactory";

export function buildForm(factory: FormAbstractFactory): string {
  return (
    factory.createButton().render() +
    factory.createCheckbox().render() +
    factory.createInput().render()
  );
}
