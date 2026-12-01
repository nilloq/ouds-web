<script setup lang="ts">
import type { InputHTMLAttributes } from "vue";
import type { SwitchProps } from "./switch.types.js";
import SwitchField from "./Switch.vue";

defineOptions({ inheritAttrs: false });

// Native attributes stay in $attrs so they reach the native control unchanged.
interface Props
  extends
    /* @vue-ignore */ Omit<InputHTMLAttributes, keyof SwitchProps>,
    Omit<SwitchProps, "checked"> {}

const props = defineProps<Props>();

const modelValue = defineModel<boolean>({ default: false });
const emit = defineEmits<{
  change: [event: Event];
}>();

function updateValue(event: Event): void {
  modelValue.value = (event.target as HTMLInputElement).checked;
  emit("change", event);
}
</script>

<template>
  <SwitchField v-bind="{ ...$attrs, ...props }" :checked="modelValue" @change="updateValue">
    <template v-if="$slots.label" #label><slot name="label" /></template>
    <template v-if="$slots.asset" #asset><slot name="asset" /></template>
    <template v-if="$slots.description" #description><slot name="description" /></template>
  </SwitchField>
</template>
