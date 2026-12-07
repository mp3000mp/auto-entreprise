import { afterEach, describe, expect, test } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import Component from '@/components/Mp3000FormModal.vue'

const stubs = ['font-awesome-icon']

// the modals are attached to the body and listen to Escape on window: none may outlive its test
enableAutoUnmount(afterEach)

function mountModal(props: Record<string, unknown> = {}) {
  return mount(Component, {
    props: { title: 'Nouveau client', isShowing: true, ...props },
    slots: { default: '<input class="the-field" />' },
    global: { stubs },
    attachTo: document.body
  })
}

const cancelButton = (wrapper: ReturnType<typeof mountModal>) =>
  wrapper.findAll<HTMLButtonElement>('.modal-footer button')[0]
const submitButton = (wrapper: ReturnType<typeof mountModal>) =>
  wrapper.findAll<HTMLButtonElement>('.modal-footer button')[1]

describe('Mp3000FormModal.vue', () => {
  test('draws the title, the fields and the footer', () => {
    const wrapper = mountModal({ error: 'Nom non valide' })

    expect(wrapper.find('.modal-header h5').text()).toBe('Nouveau client')
    expect(wrapper.find('.modal-body .the-field').exists()).toBeTruthy()
    expect(wrapper.find('.modal-footer .text-danger').text()).toBe('Nom non valide')
    expect(cancelButton(wrapper).text()).toBe('Annuler')
    expect(submitButton(wrapper).text()).toBe('Valider')
  })

  test('emits submit from Valider', async () => {
    const wrapper = mountModal()

    await submitButton(wrapper).trigger('click')

    expect(wrapper.emitted('submit')).toHaveLength(1)
    expect(wrapper.emitted('cancel')).toBeUndefined()
  })

  test('emits cancel from Annuler, the cross and Escape', async () => {
    const wrapper = mountModal()

    await cancelButton(wrapper).trigger('click')
    await wrapper.find('.modal-header font-awesome-icon-stub').trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }))

    expect(wrapper.emitted('cancel')).toHaveLength(3)
    expect(wrapper.emitted('submit')).toBeUndefined()
  })

  test('locks the buttons while submitting', () => {
    const wrapper = mountModal({ isSubmitting: true })

    expect(cancelButton(wrapper).element.disabled).toBe(true)
    expect(submitButton(wrapper).element.disabled).toBe(true)
    expect(submitButton(wrapper).find('.spinner-border').exists()).toBeTruthy()
  })

  test('disables the fields while submitting, and only then', async () => {
    const wrapper = mountModal()
    const field = wrapper.find<HTMLInputElement>('.the-field').element
    expect(field.matches(':disabled')).toBe(false)

    await wrapper.setProps({ isSubmitting: true })

    expect(field.matches(':disabled')).toBe(true)
  })

  test('shows the loader instead of the form while loading', () => {
    const wrapper = mountModal({ isLoading: true })

    expect(wrapper.find('.the-field').exists()).toBeFalsy()
    expect(wrapper.find('.spinner-border').exists()).toBeTruthy()
  })

  test('stacks above another modal with zIndex', () => {
    expect(mountModal().find('.modal').attributes('style')).toContain('z-index: 1055')
    expect(mountModal({ zIndex: 1100 }).find('.modal').attributes('style')).toContain(
      'z-index: 1100'
    )
  })
})
