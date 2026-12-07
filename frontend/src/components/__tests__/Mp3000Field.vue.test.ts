import { describe, expect, test } from 'vitest'
import { defineComponent, ref } from 'vue'
import { mount } from '@vue/test-utils'
import Component from '@/components/Mp3000Field.vue'

describe('Mp3000Field.vue', () => {
  test('ties the label to the control', () => {
    const wrapper = mount(Component, { props: { label: 'Nom', modelValue: '' } })

    const id = wrapper.find('input').attributes('id')
    expect(id).toBeTruthy()
    expect(wrapper.find('label').attributes('for')).toBe(id)
    expect(wrapper.find('label').text()).toBe('Nom')
  })

  test('binds v-model both ways', async () => {
    const wrapper = mount(Component, { props: { label: 'Nom', modelValue: 'ACME' } })
    expect(wrapper.find('input').element.value).toBe('ACME')

    await wrapper.find('input').setValue('Globex')

    expect(wrapper.emitted('update:modelValue')).toEqual([['Globex']])
  })

  test('emits a number from a number field', async () => {
    const wrapper = mount(Component, { props: { label: 'Montant', type: 'number', modelValue: 0 } })

    await wrapper.find('input').setValue('12')

    expect(wrapper.find('input').attributes('type')).toBe('number')
    expect(wrapper.emitted('update:modelValue')).toEqual([[12]])
  })

  test('draws a textarea', async () => {
    const wrapper = mount(Component, {
      props: { label: 'Commentaires', type: 'textarea', modelValue: '' },
      attrs: { placeholder: 'Notes', class: 'ms-2' }
    })

    await wrapper.find('textarea').setValue('Relancer')

    expect(wrapper.find('input').exists()).toBeFalsy()
    expect(wrapper.find('textarea').attributes('placeholder')).toBe('Notes')
    expect(wrapper.find('textarea').classes()).toContain('ms-2')
    expect(wrapper.find('label').attributes('for')).toBe(wrapper.find('textarea').attributes('id'))
    expect(wrapper.emitted('update:modelValue')).toEqual([['Relancer']])
  })

  test('disables the control', () => {
    const wrapper = mount(Component, { props: { label: 'Nom', modelValue: '', disabled: true } })

    expect(wrapper.find('input').element.disabled).toBe(true)
  })

  test('disables the textarea', () => {
    const wrapper = mount(Component, {
      props: { label: 'Commentaires', type: 'textarea', modelValue: '', disabled: true }
    })

    expect(wrapper.find('textarea').element.disabled).toBe(true)
  })

  test('passes attributes and listeners to the control', async () => {
    let entered = 0
    const wrapper = mount(Component, {
      props: { label: 'Nom', modelValue: '' },
      attrs: { placeholder: 'Username', min: '0', class: 'ms-2', onKeyup: () => entered++ }
    })

    const input = wrapper.find('input')
    expect(input.attributes('placeholder')).toBe('Username')
    expect(input.attributes('min')).toBe('0')
    expect(input.classes()).toContain('ms-2')
    expect(wrapper.find('div').attributes('placeholder')).toBeUndefined()
    await input.trigger('keyup', { key: 'Enter' })
    expect(entered).toBe(1)
  })

  test.each(['text', 'textarea'])('can be focused through a template ref (%s)', async (type) => {
    const Parent = defineComponent({
      components: { Mp3000Field: Component },
      setup() {
        const field = ref<InstanceType<typeof Component> | null>(null)
        return { field, value: ref(''), type }
      },
      template: '<mp3000-field ref="field" label="Mot de passe" :type="type" v-model="value" />'
    })
    const wrapper = mount(Parent, { attachTo: document.body })

    wrapper.vm.field!.focus()

    expect(document.activeElement).toBe(wrapper.find('input, textarea').element)
    wrapper.unmount()
  })

  test('keeps the label tied when the caller sets an id', () => {
    const wrapper = mount(Component, {
      props: { label: 'Nom', modelValue: '' },
      attrs: { id: 'custom' }
    })

    expect(wrapper.find('label').attributes('for')).toBe(wrapper.find('input').attributes('id'))
  })

  test('hides the label but keeps it tied, and drops the spacing', () => {
    const wrapper = mount(Component, { props: { label: 'Code', modelValue: '', hideLabel: true } })

    const label = wrapper.find('label')
    expect(label.classes()).toContain('visually-hidden')
    expect(label.attributes('for')).toBe(wrapper.find('input').attributes('id'))
    expect(wrapper.find('div').classes()).not.toContain('mb-2')
    expect(wrapper.find('div').classes()).toContain('mp3000-field-inline')
  })

  test('spaces a field with a visible label', () => {
    const wrapper = mount(Component, { props: { label: 'Nom', modelValue: '' } })

    expect(wrapper.find('label').classes()).not.toContain('visually-hidden')
    expect(wrapper.find('div').classes()).toContain('mb-2')
  })
})
