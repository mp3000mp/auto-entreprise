import { describe, expect, test } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import Component from '@/components/Mp3000DateField.vue'
import dayjs from '@/misc/dayjs'

describe('Mp3000DateField.vue', () => {
  test('ties the label to the real picker input', async () => {
    // the real vue-datepicker, not a stub: the input id is its own (dp-input-<uid>)
    const wrapper = mount(Component, {
      props: { label: 'Date envoi', modelValue: dayjs('2026-12-07') }
    })
    await flushPromises() // the picker formats its input value after mounting

    const input = wrapper.find('input')
    expect(input.attributes('id')).toMatch(/^dp-input-./)
    expect(wrapper.find('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.element.value).toBe('07/12/2026')
    // an aria-label would win over the <label> and be read instead ("Datepicker input", in English)
    expect(input.attributes('aria-label')).toBeUndefined()
  })

  test('passes attributes to the picker, not the wrapper', async () => {
    const wrapper = mount(Component, {
      props: { label: 'Date envoi', modelValue: null },
      attrs: { placeholder: 'jj/mm/aaaa' }
    })
    await flushPromises()

    expect(wrapper.find('input').attributes('placeholder')).toBe('jj/mm/aaaa')
    expect(wrapper.find('div').attributes('placeholder')).toBeUndefined()
  })

  test('relays v-model and disabled', async () => {
    const wrapper = mount(Component, {
      props: { label: 'Date envoi', modelValue: null, disabled: true }
    })

    expect(wrapper.find('input').element.disabled).toBe(true)
    await wrapper
      .findComponent({ name: 'DatePicker' })
      .vm.$emit('update:modelValue', dayjs('2026-12-08'))

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const emitted = wrapper.emitted('update:modelValue')![0][0] as any
    expect(emitted.format('YYYY-MM-DD')).toBe('2026-12-08')
  })
})
