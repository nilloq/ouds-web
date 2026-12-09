<script setup lang="ts">
import OudsDocumentationLink from "../ui/OudsDocumentationLink.vue";
import { computed, nextTick, reactive, useTemplateRef } from "vue";
import {
  OudsTag,
  OudsSelect,
  OudsCheckbox,
  OudsTextInput,
  tagVariants,
  tagSizes,
  type TagVariant,
  type TagSize,
} from "@nilloq/ouds-web/vue";
import { defineOudsTag } from "@nilloq/ouds-web/components/tag";
import ComponentPlayground from "../ui/ComponentPlayground.vue";
import { useStore } from "../../utils/store";

const { codeDisplayMode } = useStore();
defineOudsTag();
const defaults = () => ({
  label: "Eco-friendly",
  variant: "categorical-1" as TagVariant,
  size: "medium" as TagSize,
  muted: false,
  statusIcon: false,
  bullet: false,
  disabled: false,
  loading: false,
  loadingText: "Loading",
  removeText: "Remove this tag",
  squared: false,
  removed: false,
});
const state = reactive(defaults());
const preview = useTemplateRef<HTMLParagraphElement>("tagPreview");
const input = computed(() => state.variant === "input");
const categorical = computed(() => state.variant.startsWith("categorical-"));
const functional = computed(() =>
  ["positive", "info", "warning", "negative"].includes(state.variant),
);
const variantOptions = tagVariants.map((value) => ({ label: value, value }));
const sizeOptions = tagSizes.map((value) => ({ label: value, value }));
const escaped = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const scriptCloseTag = "</scr" + "ipt>";
const generatedCode = computed(() => {
  const attrs = [
    `variant="${state.variant}"`,
    ...(!input.value ? [`size="${state.size}"`] : []),
    ...(state.muted && !categorical.value && !input.value ? ["muted"] : []),
    ...(state.statusIcon && functional.value ? ["status-icon"] : []),
    ...(state.bullet && !input.value ? ["bullet"] : []),
    ...(state.disabled ? ["disabled"] : []),
    ...(state.loading && !input.value ? ["loading"] : []),
    ...(!input.value && state.loadingText !== "Loading"
      ? [`loading-text="${escaped(state.loadingText)}"`]
      : []),
    ...(input.value && state.removeText !== "Remove this tag"
      ? [`remove-text="${escaped(state.removeText)}"`]
      : []),
    ...(state.squared && !input.value ? ['class="rounded-none"'] : []),
  ].join(" ");
  const label = escaped(state.label);
  if (codeDisplayMode.value === "html") {
    return `<script type="module">\nimport { defineOudsTag } from "@nilloq/ouds-web/components/tag";\n\ndefineOudsTag();\n${scriptCloseTag}\n\n<p><ouds-tag ${attrs}>${label}</ouds-tag></p>`;
  }
  return `<script setup>\nimport { OudsTag } from "@nilloq/ouds-web/vue";\n${scriptCloseTag}\n\n<template>\n  <p><OudsTag ${attrs}>${label}</OudsTag></p>\n</template>`;
});

async function setPreviewRemoved(removed: boolean) {
  if (!input.value) return;
  state.removed = removed;
  await nextTick();
  preview.value?.querySelector("button")?.focus();
}
</script>

<template>
  <main>
    <nav class="breadcrumbs mb-medium" aria-label="Breadcrumb">
      <a href="/components">Components</a><span aria-hidden="true"> / </span><span>Tag</span>
    </nav>
    <header class="mb-large">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-small mb-small">
        <h1 class="mb-none">Tag</h1>
        <OudsDocumentationLink component="tags" label="Tag" />
      </div>
      <p>Display a status or category, or let users remove a selected value with an input tag.</p>
    </header>
    <ComponentPlayground
      title="Tag"
      description="Adjust the options to preview the tag and its code."
      :code="generatedCode"
      :language="codeDisplayMode"
      @reset="Object.assign(state, defaults())"
    >
      <template #preview>
        <p ref="tagPreview" class="d-flex justify-content-center mb-none">
          <button
            v-if="input && state.removed"
            type="button"
            class="btn btn-default"
            @click="setPreviewRemoved(false)"
          >
            Restore tag
          </button>
          <OudsTag
            v-else-if="codeDisplayMode === 'vue'"
            :variant="state.variant"
            :size="state.size"
            :muted="state.muted"
            :status-icon="state.statusIcon"
            :bullet="state.bullet"
            :disabled="state.disabled"
            :loading="state.loading"
            :loading-text="state.loadingText"
            :remove-text="state.removeText"
            :class="{ 'rounded-none': state.squared && !input }"
            @click="setPreviewRemoved(true)"
            >{{ state.label }}</OudsTag
          >
          <ouds-tag
            v-else
            :variant="state.variant"
            :size="state.size"
            :muted="state.muted"
            :status-icon="state.statusIcon"
            :bullet="state.bullet"
            :disabled="state.disabled"
            :loading="state.loading"
            :loading-text="state.loadingText"
            :remove-text="state.removeText"
            :class="{ 'rounded-none': state.squared && !input }"
            @click="setPreviewRemoved(true)"
            >{{ state.label }}</ouds-tag
          >
        </p>
      </template>
      <template #controls>
        <div class="d-flex flex-column gap-small">
          <OudsTextInput v-model="state.label" outlined label="Label" />
          <OudsSelect v-model="state.variant" outlined label="Variant" :options="variantOptions" />
          <OudsCheckbox v-model="state.disabled" label="disabled" />
          <OudsTextInput
            v-if="input"
            v-model="state.removeText"
            outlined
            label="remove-text"
            helper-text="Screen-reader text describing the removal action."
          />
          <template v-else>
            <OudsSelect v-model="state.size" outlined label="Size" :options="sizeOptions" />
            <OudsCheckbox v-model="state.muted" :disabled="categorical" label="muted" />
            <OudsCheckbox v-model="state.statusIcon" :disabled="!functional" label="status-icon" />
            <OudsCheckbox v-model="state.bullet" label="bullet" />
            <OudsCheckbox v-model="state.loading" label="loading" />
            <OudsTextInput
              v-model="state.loadingText"
              outlined
              label="loading-text"
              helper-text="Screen-reader announcement while loading. Default: Loading."
            />
            <OudsCheckbox v-model="state.squared" label="Squared corners (rounded-none)" />
          </template>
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
            <td>neutral</td>
            <td>{{ tagVariants.join(" | ") }}</td>
          </tr>
          <tr>
            <th scope="row"><code>size</code></th>
            <td>medium</td>
            <td>{{ tagSizes.join(" | ") }}. Applies to display tags.</td>
          </tr>
          <tr>
            <th scope="row"><code>muted</code></th>
            <td>false</td>
            <td>Boolean. Secondary appearance for standard display tags.</td>
          </tr>
          <tr>
            <th scope="row"><code>status-icon</code></th>
            <td>false</td>
            <td>Boolean. Dedicated icon for positive, info, warning, and negative variants.</td>
          </tr>
          <tr>
            <th scope="row"><code>bullet</code></th>
            <td>false</td>
            <td>Boolean. Shows a decorative bullet on display tags without a status icon.</td>
          </tr>
          <tr>
            <th scope="row"><code>disabled</code></th>
            <td>false</td>
            <td>Boolean. Disables the input tag button or dims a display tag.</td>
          </tr>
          <tr>
            <th scope="row"><code>loading</code></th>
            <td>false</td>
            <td>
              Boolean. Shows an animated loader and accessible loading status on display tags.
            </td>
          </tr>
          <tr>
            <th scope="row"><code>loading-text</code></th>
            <td>Loading</td>
            <td>
              Localized, visually hidden loading status. The JavaScript property is
              <code>loadingText</code>.
            </td>
          </tr>
          <tr>
            <th scope="row"><code>remove-text</code></th>
            <td>Remove this tag</td>
            <td>
              Localized, visually hidden action text appended to the input tag label. The JavaScript
              property is <code>removeText</code>.
            </td>
          </tr>
        </tbody>
      </table>
    </section>
    <section id="slots">
      <h2>Slots</h2>
      <p><code>default</code> supplies the tag content and defaults to “Tag”.</p>
    </section>
    <section id="events">
      <h2>Events</h2>
      <p>Handle the input tag’s native <code>click</code> event to remove the selected value.</p>
    </section>
  </main>
</template>
