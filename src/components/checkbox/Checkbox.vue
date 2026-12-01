<script setup lang="ts">
import {
  toRef,
  computed,
  inject,
  ref,
  useAttrs,
  useId,
  watchEffect,
  type InputHTMLAttributes,
  type StyleValue,
} from "vue";
import { useControlItemSlots } from "../shared/control-item-slots.js";
import { checkboxElementIdKey } from "./checkbox.context.js";

import type { CheckboxProps } from "./checkbox.types.js";

defineOptions({ inheritAttrs: false });

const {
  label = "Checkbox",
  description = "",
  value = "",
  checked = false,
  disabled = false,
  required = false,
  divider = false,
  indeterminate = false,
  readonly = false,
  invalid = false,
  reverse = false,
  maxWidth = false,
  standalone = false,
} = defineProps<CheckboxProps>();
const attrs = useAttrs();
// Keep layout attributes on the component wrapper and native attributes on the control.
function controlAttrs() {
  const { class: _class, style: _style, ...forwarded } = attrs;
  return forwarded;
}
const id = toRef(() => attrs.id as string | undefined);
const input = ref<HTMLInputElement | HTMLSpanElement>();
const generatedId = useId();
const elementId = inject(checkboxElementIdKey, undefined);
const hasSlot = useControlItemSlots(elementId !== undefined);
const checkboxId = toRef(() => {
  // Light DOM shares its ID namespace with the host and other custom-element apps.
  if (elementId) return `${id.value || elementId}-input`;
  return id.value || `ouds-checkbox-${generatedId}`;
});
const labelId = toRef(() => `${checkboxId.value}-label`);
const descriptionId = toRef(() => `${checkboxId.value}-description`);
// Read parent attributes and slot presence on each render.
function hasDescription() {
  return !standalone && Boolean(description || hasSlot("description"));
}
function describedBy() {
  const ids = [attrs["aria-describedby"] as string | undefined];
  if (hasDescription()) ids.push(descriptionId.value);
  return ids.filter(Boolean).join(" ") || undefined;
}
function labelledBy() {
  return [attrs["aria-labelledby"], labelId.value].filter(Boolean).join(" ");
}
function indicatorBindings() {
  const shared = {
    ...controlAttrs(),
    id: checkboxId.value,
    "aria-describedby": describedBy(),
    "aria-invalid": invalid || (attrs["aria-invalid"] as InputHTMLAttributes["aria-invalid"]),
  };
  if (readonly) {
    return {
      ...shared,
      role: "checkbox",
      "aria-readonly": "true",
      "aria-disabled": "true",
      tabindex: 0,
      "aria-checked": indeterminate ? "mixed" : checked,
      "aria-labelledby": labelledBy(),
    };
  }
  return { ...shared, type: "checkbox", value, checked, disabled, required };
}
// Standalone read-only checkboxes use a span wrapper: a label cannot label a span indicator.
const wrapperTag = computed(() => {
  if (!standalone) return "div";
  return readonly ? "span" : "label";
});
const wrapperClasses = computed(() =>
  standalone
    ? ["checkbox-standalone", { "component-max-width": maxWidth }]
    : [
        "checkbox-item",
        {
          "control-item-divider": divider,
          "control-item-reverse": reverse,
          "component-max-width": maxWidth,
        },
      ],
);
watchEffect(() => {
  if (input.value && "indeterminate" in input.value) input.value.indeterminate = indeterminate;
});
</script>

<template>
  <component
    :is="wrapperTag"
    :class="[wrapperClasses, attrs.class]"
    :style="attrs.style as StyleValue"
  >
    <template v-if="standalone">
      <component
        :is="readonly ? 'span' : 'input'"
        ref="input"
        class="control-item-indicator"
        v-bind="indicatorBindings()"
      />
      <span :id="labelId" class="visually-hidden"
        ><slot name="label">{{ label }}</slot></span
      >
    </template>
    <template v-else>
      <div class="control-item-assets-container">
        <component
          :is="readonly ? 'span' : 'input'"
          ref="input"
          class="control-item-indicator"
          v-bind="indicatorBindings()"
        />
      </div>
      <div class="control-item-text-container">
        <component
          :is="readonly ? 'span' : 'label'"
          :id="labelId"
          class="control-item-label"
          :class="{ 'is-required': required }"
          :for="readonly ? undefined : checkboxId"
          ><slot name="label">{{ label }}</slot></component
        >
        <p v-if="hasDescription()" :id="descriptionId" class="control-item-description">
          <slot name="description">{{ description }}</slot>
        </p>
      </div>
      <div v-if="hasSlot('asset')" class="control-item-assets-container">
        <slot name="asset" />
      </div>
    </template>
  </component>
</template>
