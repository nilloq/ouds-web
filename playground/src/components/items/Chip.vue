<script setup lang="ts">
import { computed, reactive } from "vue";
import {
  OudsChip,
  OudsCheckbox,
  OudsSelect,
  OudsTextInput,
  type ChipInputType,
  type ChipVariant,
} from "@nilloq/ouds-web/vue";
import { defineOudsChip } from "@nilloq/ouds-web/components/chip";
import ComponentPlayground from "../ui/ComponentPlayground.vue";
import OudsDocumentationLink from "../ui/OudsDocumentationLink.vue";
import { useStore } from "../../utils/store";
import svgSprite from "../../assets/img/solaris-icons-sprite.svg";

const { codeDisplayMode } = useStore();
defineOudsChip();

const defaults = () => ({
  label: "Apple",
  variant: "filter" as ChipVariant,
  inputType: "checkbox" as ChipInputType,
  checked: false,
  disabled: false,
  iconOnly: false,
});
const state = reactive(defaults());
const variantOptions = [
  { label: "Filter", value: "filter" },
  { label: "Suggestion", value: "suggestion" },
];
const inputOptions = [
  { label: "Checkbox", value: "checkbox" },
  { label: "Radio", value: "radio" },
];
const escaped = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const scriptCloseTag = "</scr" + "ipt>";
const generatedCode = computed(() => {
  const html = codeDisplayMode.value === "html";
  const tag = html ? "ouds-chip" : "OudsChip";
  const attrs = [
    `variant="${state.variant}"`,
    `label="${escaped(state.label)}"`,
    ...(state.variant === "filter" ? [`input-type="${state.inputType}"`] : []),
    ...(state.variant === "filter"
      ? html
        ? state.checked
          ? ["checked"]
          : []
        : ['v-model="selected"']
      : []),
    ...(state.disabled ? ["disabled"] : []),
    ...(state.iconOnly ? ["icon-only"] : []),
  ].join(" ");
  const icon = state.iconOnly
    ? html
      ? '<svg slot="icon" aria-hidden="true"><use href="/assets/img/solaris-icons-sprite.svg#star-favourite-fill" /></svg>'
      : '<template #icon><svg aria-hidden="true"><use href="/assets/img/solaris-icons-sprite.svg#star-favourite-fill" /></svg></template>'
    : "";
  const chip = `<${tag} ${attrs}>${icon}</${tag}>`;
  const list = `<ul class="chips-container" aria-label="${state.variant === "filter" ? "Filter by" : "Suggestions"}">\n    ${chip}\n  </ul>`;
  if (html) {
    return `<script type="module">\nimport { defineOudsChip } from "@nilloq/ouds-web/components/chip";\n\ndefineOudsChip();\n${scriptCloseTag}\n\n${list}`;
  }
  return `<script setup>\n${state.variant === "filter" ? 'import { ref } from "vue";\n' : ""}import { OudsChip } from "@nilloq/ouds-web/vue";${state.variant === "filter" ? `\n\nconst selected = ref(${state.checked});` : ""}\n${scriptCloseTag}\n\n<template>\n  ${list}\n</template>`;
});

function onElementChecked(event: Event) {
  state.checked = (event as CustomEvent<[boolean]>).detail[0];
}
</script>

<template>
  <main>
    <nav class="breadcrumbs mb-medium" aria-label="Breadcrumb">
      <a href="/components">Components</a><span aria-hidden="true"> / </span><span>Chip</span>
    </nav>
    <header class="mb-large">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-small mb-small">
        <h1 class="mb-none">Chip</h1>
        <OudsDocumentationLink component="chips" label="Chip" />
      </div>
      <p>Use filter chips to select options and suggestion chips to start an action.</p>
    </header>
    <ComponentPlayground
      title="Chip"
      description="Adjust the chip and copy a Vue or custom-element example."
      :code="generatedCode"
      :language="codeDisplayMode"
      @reset="Object.assign(state, defaults())"
    >
      <template #preview>
        <ul
          class="chips-container"
          :aria-label="state.variant === 'filter' ? 'Filter by' : 'Suggestions'"
        >
          <OudsChip
            v-if="codeDisplayMode === 'vue'"
            v-model="state.checked"
            :variant="state.variant"
            :input-type="state.inputType"
            :label="state.label"
            :disabled="state.disabled"
            :icon-only="state.iconOnly"
          >
            <template v-if="state.iconOnly" #icon>
              <svg aria-hidden="true">
                <use :href="`${svgSprite}#star-favourite-fill`" />
              </svg>
            </template>
          </OudsChip>
          <ouds-chip
            v-else
            :key="String(state.iconOnly)"
            :variant="state.variant"
            :input-type="state.inputType"
            :label="state.label"
            :checked="state.checked"
            :disabled="state.disabled"
            :icon-only="state.iconOnly"
            @update:checked="onElementChecked"
          >
            <svg v-if="state.iconOnly" slot="icon" aria-hidden="true">
              <use :href="`${svgSprite}#star-favourite-fill`" />
            </svg>
          </ouds-chip>
        </ul>
      </template>
      <template #controls>
        <div class="d-flex flex-column gap-small">
          <OudsTextInput v-model="state.label" outlined label="Label" />
          <OudsSelect v-model="state.variant" outlined label="Variant" :options="variantOptions" />
          <OudsSelect
            v-if="state.variant === 'filter'"
            v-model="state.inputType"
            outlined
            label="Input type"
            :options="inputOptions"
          />
          <OudsCheckbox v-if="state.variant === 'filter'" v-model="state.checked" label="checked" />
          <OudsCheckbox v-model="state.disabled" label="disabled" />
          <OudsCheckbox v-model="state.iconOnly" label="icon-only" />
        </div>
      </template>
    </ComponentPlayground>
    <section class="pt-large" id="api">
      <h2>Attributes</h2>
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Property</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><code>variant</code></th>
            <td>filter</td>
            <td>filter or suggestion.</td>
          </tr>
          <tr>
            <th scope="row"><code>input-type</code></th>
            <td>checkbox</td>
            <td>checkbox or radio for filter chips. Use a shared name for a radio group.</td>
          </tr>
          <tr>
            <th scope="row"><code>label</code></th>
            <td>Chip</td>
            <td>Visible label, or accessible text for an icon-only chip.</td>
          </tr>
          <tr>
            <th scope="row"><code>checked</code></th>
            <td>false</td>
            <td>Selected state for filter chips. Vue uses v-model.</td>
          </tr>
          <tr>
            <th scope="row"><code>disabled</code></th>
            <td>false</td>
            <td>Disables the input or button.</td>
          </tr>
          <tr>
            <th scope="row"><code>icon-only</code></th>
            <td>false</td>
            <td>Shows only the icon and keeps the label available to screen readers.</td>
          </tr>
        </tbody>
      </table>
    </section>
    <section id="slots">
      <h2>Slots</h2>
      <p>
        <code>default</code> replaces the label. <code>icon</code> appears after the filter label or
        before the suggestion label.
      </p>
      <p>Place chips in a <code>ul.chips-container</code> with a descriptive accessible name.</p>
    </section>
    <section id="events">
      <h2>Events</h2>
      <p>
        Filter chips emit <code>change</code> and <code>update:checked</code>. Suggestion chips
        expose the native button <code>click</code> event.
      </p>
    </section>
  </main>
</template>
