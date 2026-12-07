<script setup lang="ts">
import { ref, useId } from 'vue'

/**
 * A labelled text, number, email, password or multi-line field. Attributes and listeners
 * (`placeholder`, `min`, `class`, `@keyup.enter`…) go to the control, not the wrapper; an `id`
 * passed by the caller is ignored, the label needs the generated one.
 */
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    label: string
    type?: 'text' | 'number' | 'email' | 'password' | 'textarea'
    disabled?: boolean
    /** Keep the label for screen readers only, and lay the control out inline (no wrapper box). */
    hideLabel?: boolean
  }>(),
  {
    type: 'text',
    disabled: false,
    hideLabel: false
  }
)

// v-model on an <input type="number"> gives a number, as it did when views wrote the input
const model = defineModel<string | number | null>()

const id = useId()
const control = ref<HTMLInputElement | HTMLTextAreaElement | null>(null)

defineExpose({ focus: () => control.value?.focus() })
</script>

<template>
  <div :class="hideLabel ? 'mp3000-field-inline' : 'mb-2'">
    <label :for="id" :class="{ 'visually-hidden': hideLabel }">{{ label }}</label>
    <textarea
      v-if="type === 'textarea'"
      v-bind="$attrs"
      :id="id"
      ref="control"
      v-model="model"
      class="form-control"
      :disabled="disabled"
    />
    <input
      v-else
      v-bind="$attrs"
      :id="id"
      ref="control"
      v-model="model"
      :type="type"
      class="form-control"
      :disabled="disabled"
    />
  </div>
</template>

<style lang="scss">
// the control becomes a direct child of the parent's layout (an inline flex row, say)
.mp3000-field-inline {
  display: contents;
}
</style>
