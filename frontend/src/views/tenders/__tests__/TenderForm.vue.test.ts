import { describe, expect, test } from 'vitest'
import Component from '@/views/tenders/TenderForm.vue'
import { flushPromises, mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { vi } from 'vitest'
import Mp3000Button from '@/components/Mp3000Button.vue'
import { useTenderStore } from '@/stores/tender'
import { initTenderStatuses } from '@tests/data/tender'
import { initOpportunities } from '@tests/data/opportunity'

const stubs = ['font-awesome-icon']

describe('TenderForm.vue', () => {
  test('triggers submit event', async () => {
    const opportunity = initOpportunities(false)[0]
    const statuses = initTenderStatuses()
    const wrapper = mount(Component, {
      props: {
        tender: null,
        opportunity,
        isShowing: true
      },
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            stubActions: true,
            initialState: {
              tender: {
                statuses
              }
            }
          })
        ],
        stubs
      }
    })
    const submit = wrapper.findAllComponents(Mp3000Button)[1].find('button')

    await submit.trigger('click')
    expect(wrapper.find('.text-danger').text()).toEqual('TJM non valide')

    await wrapper.findAll('input[type=number]')[0].setValue(150)
    await submit.trigger('click')
    expect(wrapper.find('.text-danger').text()).toEqual('')

    // todo date status vs dates consistency

    const store = useTenderStore()
    expect(store.add).toHaveBeenCalledTimes(1)
    const arg = vi.mocked(store.add).mock.calls[0][0]
    expect(arg).toEqual({
      version: 2,
      averageDailyRate: 150,
      opportunity,
      status: statuses[0],
      sentAt: null,
      acceptedAt: null,
      refusedAt: null,
      canceledAt: null,
      comments: ''
    })
  })

  test('sends comments as text', async () => {
    const wrapper = mount(Component, {
      props: {
        tender: null,
        opportunity: initOpportunities(false)[0],
        isShowing: true
      },
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            stubActions: true,
            initialState: { tender: { statuses: initTenderStatuses() } }
          })
        ],
        stubs
      }
    })
    await flushPromises() // onMounted resets the form once the statuses are there

    await wrapper.findAll('input[type=number]')[0].setValue(150)
    const commentsGroup = wrapper
      .findAll('.form-group')
      .find((group) => group.find('label').text() === 'Commentaires')!
    await commentsGroup.find('input, textarea').setValue('Relancer en janvier')
    await wrapper.findAllComponents(Mp3000Button)[1].find('button').trigger('click')

    const store = useTenderStore()
    expect(vi.mocked(store.add).mock.calls[0][0].comments).toBe('Relancer en janvier')
  })
})
