import { describe, expect, test } from 'vitest'
import { toRaw } from 'vue'
import { mount } from '@vue/test-utils'
import Component from '@/components/Mp3000Select.vue'

const options = [
  { value: 1, label: 'Logiciel' },
  { value: 2, label: 'Matériel' }
]

describe('Mp3000Select.vue', () => {
  test('ties the label to the select and lists the options', () => {
    const wrapper = mount(Component, { props: { label: 'Type', options, modelValue: 1 } })

    expect(wrapper.find('label').attributes('for')).toBe(wrapper.find('select').attributes('id'))
    expect(wrapper.findAll('option').map((option) => option.text())).toEqual([
      'Logiciel',
      'Matériel'
    ])
    expect(wrapper.find('select').element.value).toBe('1')
  })

  test('emits the value with its type', async () => {
    const wrapper = mount(Component, { props: { label: 'Type', options, modelValue: 1 } })

    await wrapper.find('select').setValue('2')

    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  test('emits an object value as is', async () => {
    const statuses = [
      { value: { id: 1, code: 'DRAFT' }, label: 'Brouillon' },
      { value: { id: 2, code: 'SENT' }, label: 'Envoyé' }
    ]
    const wrapper = mount(Component, {
      props: { label: 'Statut', options: statuses, modelValue: statuses[0].value }
    })

    await wrapper.findAll('option')[1].setValue()

    // the same object, not a copy (test-utils wraps the props in a reactive proxy)
    expect(toRaw(wrapper.emitted('update:modelValue')![0][0])).toBe(statuses[1].value)
  })

  test('offers an empty option that emits null', async () => {
    const wrapper = mount(Component, {
      props: { label: 'Type', options, modelValue: 1, emptyOption: '-' }
    })

    expect(wrapper.findAll('option').map((option) => option.text())).toEqual([
      '-',
      'Logiciel',
      'Matériel'
    ])
    await wrapper.findAll('option')[0].setValue()

    expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
  })

  test('shows a loader instead of the select while loading', () => {
    const wrapper = mount(Component, {
      props: { label: 'Type', options, modelValue: 1, loading: true }
    })

    expect(wrapper.find('select').exists()).toBeFalsy()
    expect(wrapper.find('.spinner-border').exists()).toBeTruthy()
    expect(wrapper.find('label').text()).toBe('Type')
    // nothing to point at while the select is not there
    expect(wrapper.find('label').attributes('for')).toBeUndefined()
  })

  test('keeps the label tied when the caller sets an id', () => {
    const wrapper = mount(Component, {
      props: { label: 'Type', options, modelValue: 1 },
      attrs: { id: 'custom' }
    })

    expect(wrapper.find('label').attributes('for')).toBe(wrapper.find('select').attributes('id'))
  })

  test('disables the select and passes attributes to it', () => {
    const wrapper = mount(Component, {
      props: { label: 'Type', options, modelValue: 1, disabled: true },
      attrs: { class: 'w-auto' }
    })

    expect(wrapper.find('select').element.disabled).toBe(true)
    expect(wrapper.find('select').classes()).toContain('w-auto')
  })
})
