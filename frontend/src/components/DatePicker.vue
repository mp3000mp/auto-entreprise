<script setup lang="ts">
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import type { Dayjs } from 'dayjs'
import { computed } from 'vue'
import dayjs from '@/misc/dayjs'

const emit = defineEmits(['update:modelValue'])
const props = withDefaults(
  defineProps<{
    disabled?: boolean
    /** Gives the input the id `dp-input-<id>`, for a label's `for`. */
    id?: string
    modelValue: Dayjs | null
  }>(),
  {
    disabled: false,
    id: undefined
  }
)

// With an id, a <label for> names the input: the picker's own aria-label ("Datepicker input",
// in English) would win over it, so it goes
const ariaLabels = computed(() => (props.id ? { input: undefined } : {}))

const value = computed({
  get() {
    return props.modelValue ? new Date(props.modelValue.format('YYYY-MM-DD')) : null
  },
  set(value) {
    // the clear icon gives null: dayjs(null) would be an invalid date, sent as "Invalid Date"
    emit('update:modelValue', value ? dayjs(value) : null)
  }
})
</script>

<template>
  <vue-date-picker
    v-model="value"
    :uid="id"
    :aria-labels="ariaLabels"
    :disabled="disabled"
    :enable-time-picker="false"
    format="dd/MM/yyyy"
    locale="fr"
  />
</template>
