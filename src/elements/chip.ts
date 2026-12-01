import { defineCustomElement } from "vue";
import ChipComponent from "../components/chip/Chip.vue";
import { chipElementIdKey } from "../components/chip/chip.context.js";
import { captureControlItemSlots } from "../components/shared/control-item-slots.js";
import type { ChipConstructor } from "../components/chip/chip.types.js";

export type * from "../components/chip/chip.types.js";

let nextElementId = 0;
const ChipElement = defineCustomElement(ChipComponent, {
  shadowRoot: false,
  configureApp(app) {
    app.provide(chipElementIdKey, `ouds-chip-element-${nextElementId++}`);
  },
});

export const OudsChip = class extends ChipElement {
  private onChecked = (event: Event): void => {
    (this as unknown as import("../components/chip/chip.types.js").ChipElement).checked = (
      event as CustomEvent<[boolean]>
    ).detail[0];
  };

  connectedCallback(): void {
    captureControlItemSlots(this);
    this.setAttribute("role", "listitem");
    this.addEventListener("update:checked", this.onChecked);
    super.connectedCallback();
  }

  disconnectedCallback(): void {
    this.removeEventListener("update:checked", this.onChecked);
    super.disconnectedCallback();
  }
} as unknown as ChipConstructor;

export function defineOudsChip(): void {
  if (typeof customElements === "undefined") return;
  if (!customElements.get("ouds-chip")) customElements.define("ouds-chip", OudsChip);
}
