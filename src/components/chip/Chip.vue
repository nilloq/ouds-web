<script setup lang="ts">
import { inject, ref, toRef, useAttrs, useHost, useId, useSlots, watch } from "vue";
import { hasCapturedControlItemSlot } from "../shared/control-item-slots.js";
import { chipElementIdKey } from "./chip.context.js";
import type { ChipProps } from "./chip.types.js";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ChipProps>(), {
  variant: "filter",
  inputType: "checkbox",
  label: "Chip",
  ariaLabel: "",
  checked: false,
  disabled: false,
  name: "",
  value: "",
  iconOnly: false,
});
const emit = defineEmits<{
  change: [event: Event];
  "update:checked": [checked: boolean];
}>();
const attrs = useAttrs();
const generatedId = useId();
const elementId = inject(chipElementIdKey, undefined);
const host = elementId ? useHost() : undefined;
const slots = useSlots();
function hasLabelSlot() {
  return elementId && host ? hasCapturedControlItemSlot(host, "default") : Boolean(slots.default);
}
const inputId = toRef(() =>
  elementId ? `${attrs.id || elementId}-input` : String(attrs.id || `ouds-chip-${generatedId}`),
);
const currentChecked = ref(props.checked);
watch(
  () => props.checked,
  (value) => {
    currentChecked.value = value;
  },
);

function nativeAttrs() {
  const { class: _class, style: _style, id: _id, "aria-label": _ariaLabel, ...forwarded } = attrs;
  return forwarded;
}

function onChange(event: Event) {
  currentChecked.value = (event.target as HTMLInputElement).checked;
  emit("update:checked", currentChecked.value);
  emit("change", event);
}
</script>

<template>
  <ul
    :class="['chips-container', attrs.class]"
    :style="attrs.style"
    :aria-label="ariaLabel || (variant === 'filter' ? 'Filter options' : 'Suggestions')"
  >
    <li :class="['chip', `chip-${variant}`]">
      <template v-if="variant === 'filter'">
        <input
          v-bind="nativeAttrs()"
          :id="inputId"
          :type="inputType"
          :name="name || undefined"
          :value="value"
          :checked="currentChecked"
          :disabled="disabled"
          @change="onChange"
        />
        <label :for="inputId" :class="['chip-interactive', { 'chip-icon': iconOnly }]">
          <span :class="{ 'visually-hidden': iconOnly }">
            <slot v-if="hasLabelSlot()" />
            <template v-else>{{ label }}</template>
          </span>
          <slot name="icon" />
        </label>
      </template>
      <button
        v-else
        v-bind="nativeAttrs()"
        :class="['chip-interactive', { 'chip-icon': iconOnly }]"
        type="button"
        :disabled="disabled"
      >
        <slot name="icon" />
        <span :class="{ 'visually-hidden': iconOnly }">
          <slot v-if="hasLabelSlot()" />
          <template v-else>{{ label }}</template>
        </span>
      </button>
    </li>
  </ul>
</template>
