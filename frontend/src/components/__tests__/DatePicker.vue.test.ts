import { describe, expect, test } from 'vitest'
import VueDatePicker from '@vuepic/vue-datepicker'
import Component from '@/components/DatePicker.vue'
import { mount } from '@vue/test-utils'
import dayjs from '@/misc/dayjs'

describe('DatePicker.vue', () => {
  test('uses dayjs', async () => {
    const wrapper = mount(Component, {
      props: {
        modelValue: dayjs('2023-11-15')
      }
    })
    const dp = wrapper.findComponent(VueDatePicker)
    await dp.vm.$emit('update:model-value', new Date('2023-12-15'))

    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    expect(emitted!.length).toBe(1)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const emittedArg = (emitted![0] as any[])[0]
    expect(dayjs.isDayjs(emittedArg)).toBeTruthy()
    expect(emittedArg.format('YYYY-MM-DD')).toEqual('2023-12-15')
  })

  test('emits null when the date is cleared', async () => {
    const wrapper = mount(Component, {
      props: {
        modelValue: dayjs('2023-11-15')
      }
    })
    // what vue-datepicker's clear icon emits
    await wrapper.findComponent(VueDatePicker).vm.$emit('update:model-value', null)

    expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
  })

  test('names its input after the id, for a label', async () => {
    const wrapper = mount(Component, { props: { modelValue: null, id: 'sent-at' } })

    expect(wrapper.find('input').attributes('id')).toBe('dp-input-sent-at')
    expect(wrapper.find('input').attributes('aria-label')).toBeUndefined()
  })

  test('keeps the picker own aria-label when no label names it', async () => {
    const wrapper = mount(Component, { props: { modelValue: null } })

    expect(wrapper.find('input').attributes('id')).toBeUndefined()
    expect(wrapper.find('input').attributes('aria-label')).toBe('Datepicker input')
  })
})
