<script setup lang="ts">
import type { InputHTMLAttributes } from "vue";
import TextInputField from "./TextInput.vue";
import type { TextInputProps } from "./text-input.types.js";

defineOptions({ inheritAttrs: false });

// Native attributes stay in $attrs so they reach the native control unchanged.
interface Props
  extends
    /* @vue-ignore */ Omit<InputHTMLAttributes, keyof TextInputProps>,
    Omit<TextInputProps, "value"> {}

const props = defineProps<Props>();

const modelValue = defineModel<string>({ default: "" });
const emit = defineEmits<{
  input: [event: Event];
  change: [event: Event];
}>();

function updateInput(event: Event): void {
  modelValue.value = (event.target as HTMLInputElement).value;
  emit("input", event);
}

function updateChange(event: Event): void {
  modelValue.value = (event.target as HTMLInputElement).value;
  emit("change", event);
}
</script>

<template>
  <TextInputField
    v-bind="{ ...$attrs, ...props }"
    :value="modelValue"
    @input="updateInput"
    @change="updateChange"
  >
    <template v-if="$slots.label" #label><slot name="label" /></template>
    <template v-if="$slots['leading-icon']" #leading-icon><slot name="leading-icon" /></template>
    <template v-if="$slots['trailing-action']" #trailing-action="slotProps"
      ><slot name="trailing-action" v-bind="slotProps"
    /></template>
    <template v-if="$slots['helper-text']" #helper-text><slot name="helper-text" /></template>
    <template v-if="$slots['error-text']" #error-text><slot name="error-text" /></template>
    <template v-if="$slots['helper-link']" #helper-link><slot name="helper-link" /></template>
  </TextInputField>
</template>
