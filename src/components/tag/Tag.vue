<script setup lang="ts">
import { computed } from "vue";
import type { TagVariant, TagSize } from "./tag.types.js";

const {
  variant = "neutral",
  size = "medium",
  muted = false,
  statusIcon = false,
  bullet = false,
  disabled = false,
  loading = false,
  loadingText = "Loading",
  removeText = "Remove this tag",
} = defineProps<{
  variant?: TagVariant;
  statusIcon?: boolean;
  size?: TagSize;
  muted?: boolean;
  bullet?: boolean;
  disabled?: boolean;
  loading?: boolean;
  /** Localized screen-reader loading announcement. */
  loadingText?: string;
  /** Localized screen-reader action for an input tag. */
  removeText?: string;
}>();

const input = computed(() => variant === "input");
const categorical = computed(() => variant.startsWith("categorical-"));
const functional = computed(() => ["positive", "info", "warning", "negative"].includes(variant));
const tagClasses = computed(() => [
  "tag",
  variant !== "neutral" && `tag-${variant}`,
  {
    "tag-muted": muted && !categorical.value,
    "tag-small": size === "small",
    disabled,
    loading,
  },
]);
</script>

<template>
  <button v-if="input" type="button" class="tag tag-input" :disabled="disabled">
    <slot>Tag</slot>
    <span class="visually-hidden">{{ removeText }}</span>
  </button>
  <span v-else :class="tagClasses">
    <template v-if="loading">
      <svg viewBox="0 0 40 40" class="tag-loader" aria-hidden="true">
        <circle class="tag-loader-inner" cx="20" cy="20" r="15"></circle>
      </svg>
      <span role="status" class="visually-hidden">{{ loadingText }}</span>
    </template>
    <span v-else-if="statusIcon && functional" class="tag-status-icon" aria-hidden="true"></span>
    <span v-else-if="bullet" class="tag-bullet" aria-hidden="true"></span>
    <slot>Tag</slot>
  </span>
</template>
