<script setup lang="ts">
import { toRef, computed, useAttrs, useId, useSlots, type StyleValue } from "vue";
import type { TextAreaProps } from "./text-area.types.js";

defineOptions({ inheritAttrs: false });

const {
  label = "Text area",
  placeholder = " ",
  helperText = "",
  errorText = "",
  helperLink = "",
  helperLinkHref = "",
  helperLinkAria = "on",
  value = "",
  outlined = false,
  disabled = false,
  readonly = false,
  required = false,
  invalid = false,
  maxWidth = false,
} = defineProps<TextAreaProps>();

const attrs = useAttrs();
// Keep layout attributes on the component wrapper and native attributes on the control.
function controlAttrs() {
  const { class: _class, style: _style, ...forwarded } = attrs;
  return forwarded;
}
const id = toRef(() => attrs.id as string | undefined);
const slots = useSlots();
const generatedId = useId();
const inputId = toRef(() => id.value || `ouds-text-area-${generatedId}`);
const helperId = toRef(() => `${inputId.value}-helper`);
const errorId = toRef(() => `${inputId.value}-error`);
const labelId = toRef(() => `${inputId.value}-label`);
const helperLinkId = toRef(() => `${inputId.value}-helper-link`);
// Attributes and slot presence can change between renders without invalidating a computed value.
function describedBy() {
  const ids = [attrs["aria-describedby"] as string | undefined];
  if ((helperText || slots["helper-text"]) && !invalid) ids.push(helperId.value);
  if (invalid && (errorText || slots["error-text"])) ids.push(errorId.value);
  if (helperLinkHref && (helperLink || slots["helper-link"])) {
    ids.push(helperLinkId.value);
  }
  return ids.filter(Boolean).join(" ") || undefined;
}
const textAreaClasses = computed(() => ["text-area", { "component-max-width": maxWidth }]);
const textAreaContainerClasses = computed(() => [
  "text-area-container",
  { "text-area-container-outlined": outlined },
]);
</script>

<template>
  <div :class="[textAreaClasses, attrs.class]" :style="attrs.style as StyleValue">
    <div :class="textAreaContainerClasses">
      <label :id="labelId" :for="inputId" :class="{ 'is-required': required }">
        <slot name="label">{{ label }}</slot>
      </label>
      <textarea
        v-bind="controlAttrs()"
        :id="inputId"
        class="text-area-field"
        :placeholder="placeholder || ' '"
        :value="value"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-describedby="describedBy()"
        :aria-invalid="invalid"
      ></textarea>
    </div>
    <p v-if="(helperText || $slots['helper-text']) && !invalid" :id="helperId" class="helper-text">
      <slot name="helper-text">{{ helperText }}</slot>
    </p>
    <p v-if="invalid && (errorText || $slots['error-text'])" :id="errorId" class="error-text">
      <slot name="error-text">{{ errorText }}</slot>
    </p>
    <a
      v-if="helperLinkHref && (helperLink || $slots['helper-link'])"
      :id="helperLinkId"
      :href="helperLinkHref"
      :aria-labelledby="`${helperLinkId} ${labelId}`"
      class="link link-small"
    >
      <slot name="helper-link">{{ helperLink }}</slot>
      <span class="visually-hidden">{{ helperLinkAria }}</span>
    </a>
  </div>
</template>
