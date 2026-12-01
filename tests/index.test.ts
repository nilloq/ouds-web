import { expect, test } from "vite-plus/test";
import {
  OudsAlert,
  defineOudsAlert,
  OudsBadge,
  defineOudsBadge,
  OudsButton,
  defineOudsButton,
  OudsCheckbox,
  defineOudsCheckbox,
  OudsChip,
  defineOudsChip,
  OudsModal,
  defineOudsModal,
  OudsRadio,
  defineOudsRadio,
  OudsSelect,
  defineOudsSelect,
  OudsSwitch,
  defineOudsSwitch,
  OudsTag,
  defineOudsTag,
  OudsTextArea,
  defineOudsTextArea,
  OudsTextInput,
  defineOudsTextInput,
} from "../src/index.ts";

const components = [
  ["alert", OudsAlert, defineOudsAlert],
  ["badge", OudsBadge, defineOudsBadge],
  ["button", OudsButton, defineOudsButton],
  ["checkbox", OudsCheckbox, defineOudsCheckbox],
  ["chip", OudsChip, defineOudsChip],
  ["modal", OudsModal, defineOudsModal],
  ["radio", OudsRadio, defineOudsRadio],
  ["select", OudsSelect, defineOudsSelect],
  ["switch", OudsSwitch, defineOudsSwitch],
  ["tag", OudsTag, defineOudsTag],
  ["text area", OudsTextArea, defineOudsTextArea],
  ["text input", OudsTextInput, defineOudsTextInput],
] as const;

test.each(components)("exports and registers the OUDS %s component", (_, component, define) => {
  expect(typeof component).toBe("function");
  expect(define).toBeTypeOf("function");
  expect(() => define()).not.toThrow();
});
