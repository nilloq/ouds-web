<script setup lang="ts">
import { computed, useAttrs } from "vue";
import type { ButtonType, ButtonVariant, ButtonSize, ButtonNavigation } from "./button.types.js";

const {
  type = "button",
  variant = "default",
  size = "medium",
  iconOnly = false,
  navigation,
  expand = false,
  onColoredBg = false,
  disabled = false,
  loading = false,
  loadingText = "Loading",
} = defineProps<{
  type?: ButtonType;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  navigation?: ButtonNavigation;
  expand?: boolean;
  onColoredBg?: boolean;
  disabled?: boolean;
  loading?: boolean;
  /** Localized screen-reader loading announcement. */
  loadingText?: string;
}>();

const attrs = useAttrs();
const accessibleLabel = () => attrs["aria-label"] || attrs.ariaLabel;

const buttonClasses = computed(() => {
  return [
    "btn",
    `btn-${variant}`,
    {
      "btn-icon": iconOnly,
      "btn-small": size === "small",
      "btn-expand": expand,
      "btn-on-colored-bg": onColoredBg,
      "loading-indeterminate": loading,
    },
    ...(navigation ? [`btn-${navigation}`] : []),
  ];
});
const buttonType = computed(() => (type === "submit" || type === "reset" ? type : "button"));
</script>

<template>
  <button
    :class="buttonClasses"
    :type="buttonType"
    :disabled="disabled || loading"
    :aria-expanded="expand ? false : undefined"
  >
    <slot />
    <span v-if="accessibleLabel()" class="visually-hidden">{{ accessibleLabel() }}</span>
    <svg
      v-if="loading"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      class="loader"
      aria-hidden="true"
    >
      <circle class="loader-inner" cx="20" cy="20" r="17"></circle>
    </svg>
    <span v-if="loading" role="status" class="visually-hidden">{{ loadingText }}</span>
  </button>
</template>
