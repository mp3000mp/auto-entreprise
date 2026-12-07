<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import { useId } from 'vue'
import DatePicker from '@/components/DatePicker.vue'

/**
 * A labelled date picker; clicking the label opens it. Attributes (`placeholder`…) go to the
 * picker, not the wrapper.
 */
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    label: string
    disabled?: boolean
  }>(),
  {
    disabled: false
  }
)

const model = defineModel<Dayjs | null>({ required: true })

const id = useId()
</script>

<template>
  <div class="mb-2">
    <!-- vue-datepicker names its input dp-input-<uid> -->
    <label :for="'dp-input-' + id">{{ label }}</label>
    <date-picker v-bind="$attrs" :id="id" v-model="model" :disabled="disabled" />
  </div>
</template>
