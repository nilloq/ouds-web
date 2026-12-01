<script setup lang="ts">
import {
  toRef,
  computed,
  useAttrs,
  useId,
  useSlots,
  type SelectHTMLAttributes,
  type StyleValue,
} from "vue";

import type { SelectProps } from "./select.types.js";

defineOptions({ inheritAttrs: false });

const {
  label = "Select",
  options = [],
  helperText = "",
  errorText = "",
  helperLink = "",
  helperLinkHref = "",
  helperLinkAria = "on",
  value = "",
  outlined = false,
  disabled = false,
  required = false,
  invalid = false,
  maxWidth = false,
  loading = false,
  loadingText = "Loading",
} = defineProps<SelectProps>();

const attrs = useAttrs();
// Keep layout attributes on the component wrapper and native attributes on the control.
function controlAttrs() {
  const { class: _class, style: _style, ...forwarded } = attrs;
  return forwarded;
}
const id = toRef(() => attrs.id as string | undefined);
const slots = useSlots();
const generatedId = useId();
const selectId = toRef(() => id.value || `ouds-select-${generatedId}`);
const labelId = toRef(() => `${selectId.value}-label`);
const helperId = toRef(() => `${selectId.value}-helper`);
const errorId = toRef(() => `${selectId.value}-error`);
const helperLinkId = toRef(() => `${selectId.value}-helper-link`);
const loadingId = toRef(() => `${selectId.value}-loading`);

// Read attributes and slot presence on each render, including parent updates.
function describedBy() {
  const ids = [attrs["aria-describedby"] as string | undefined];
  if ((helperText || slots["helper-text"]) && !invalid) ids.push(helperId.value);
  if (invalid && (errorText || slots["error-text"])) ids.push(errorId.value);
  if (helperLinkHref && (helperLink || slots["helper-link"])) ids.push(helperLinkId.value);
  if (loading) ids.push(loadingId.value);
  return ids.filter(Boolean).join(" ") || undefined;
}
const containerClasses = computed(() => [
  "select-input-container",
  { "select-input-container-outlined": outlined },
]);
const selectClasses = computed(() => ["select-input", { "component-max-width": maxWidth }]);
const fieldClasses = computed(() => ["select-input-field", { "loading-indeterminate": loading }]);
</script>

<template>
  <div :class="[selectClasses, attrs.class]" :style="attrs.style as StyleValue">
    <div :class="containerClasses">
      <slot name="leading-icon" />
      <label :id="labelId" :for="selectId" :class="{ 'is-required': required }">
        <slot name="label">{{ label }}</slot>
      </label>
      <select
        v-bind="controlAttrs()"
        :id="selectId"
        :aria-describedby="describedBy()"
        :aria-invalid="invalid || (attrs['aria-invalid'] as SelectHTMLAttributes['aria-invalid'])"
        :class="fieldClasses"
        :value="value"
        :disabled="disabled"
        :required="required"
      >
        <option value="" disabled :selected="value === ''"></option>
        <slot>
          <option
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            :selected="option.value === value"
          >
            {{ option.label }}
          </option>
        </slot>
      </select>
      <template v-if="loading">
        <svg viewBox="0 0 40 40" class="loader" aria-hidden="true">
          <circle class="loader-inner" cx="20" cy="20" r="17"></circle>
        </svg>
        <span :id="loadingId" role="status" class="visually-hidden">{{ loadingText }}</span>
      </template>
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
