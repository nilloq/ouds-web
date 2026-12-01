<script setup lang="ts">
import type { InputHTMLAttributes } from "vue";
import Chip from "./Chip.vue";
import type { ChipProps } from "./chip.types.js";

defineOptions({ inheritAttrs: false });

interface Props
  extends
    /* @vue-ignore */ Omit<InputHTMLAttributes, keyof ChipProps>,
    Omit<ChipProps, "checked"> {}
const props = defineProps<Props>();
const modelValue = defineModel<boolean>({ default: false });
const emit = defineEmits<{ change: [event: Event] }>();

function onChange(event: Event) {
  modelValue.value = (event.target as HTMLInputElement).checked;
  emit("change", event);
}
</script>

<template>
  <Chip v-bind="{ ...$attrs, ...props }" :checked="modelValue" @change="onChange">
    <template v-if="$slots.default" #default><slot /></template>
    <template v-if="$slots.icon" #icon><slot name="icon" /></template>
  </Chip>
</template>
