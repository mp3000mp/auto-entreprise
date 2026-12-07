<script setup lang="ts" generic="T">
import { useId } from 'vue'
import BootstrapLoader from '@/components/BootstrapLoader.vue'

/** A labelled select. Each option's value is emitted as is: a number stays a number, null stays null. */
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    label: string
    options: { value: T; label: string }[]
    /** Label of a first option whose value is `null` (a filter's "any"); none when absent. */
    emptyOption?: string | null
    disabled?: boolean
    /** Show a loader instead of the select, while the options are fetched. */
    loading?: boolean
  }>(),
  {
    emptyOption: null,
    disabled: false,
    loading: false
  }
)

const model = defineModel<T | null>()

const id = useId()
</script>

<template>
  <div class="mb-2">
    <label :for="loading ? undefined : id">{{ label }}</label>
    <bootstrap-loader v-if="loading" />
    <select
      v-else
      v-bind="$attrs"
      :id="id"
      v-model="model"
      class="form-select"
      :disabled="disabled"
    >
      <option v-if="emptyOption !== null" :value="null">{{ emptyOption }}</option>
      <option v-for="(option, index) in options" :key="index" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>
