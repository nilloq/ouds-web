<script setup lang="ts">
import type { InputHTMLAttributes } from "vue";
import type { RadioProps } from "./radio.types.js";
import RadioField from "./Radio.vue";

defineOptions({ inheritAttrs: false });

// Native attributes stay in $attrs so they reach the native control unchanged.
interface Props
  extends
    /* @vue-ignore */ Omit<InputHTMLAttributes, keyof RadioProps>,
    Omit<RadioProps, "checked"> {}

const props = defineProps<Props>();
const modelValue = defineModel<string>({ default: "" });
const emit = defineEmits<{
  change: [event: Event];
}>();

function updateValue(event: Event): void {
  modelValue.value = (event.target as HTMLInputElement).value;
  emit("change", event);
}
</script>

<template>
  <RadioField
    v-bind="{ ...$attrs, ...props }"
    :checked="modelValue === (props.value ?? '')"
    @change="updateValue"
  >
    <template v-if="$slots.label" #label><slot name="label" /></template>
    <template v-if="$slots.asset" #asset><slot name="asset" /></template>
    <template v-if="$slots['extra-label']" #extra-label><slot name="extra-label" /></template>
    <template v-if="$slots.description" #description><slot name="description" /></template>
  </RadioField>
</template>
