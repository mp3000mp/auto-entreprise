import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import Mp3000Button from '@/components/Mp3000Button.vue'

const meta = {
  title: 'Components/Mp3000Button',
  component: Mp3000Button,
  args: { label: 'Valider', class: 'btn-primary', onClick: fn() }
} satisfies Meta<typeof Mp3000Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = { args: { label: 'Annuler', class: 'btn-outline-primary' } }

export const Loading: Story = { args: { isLoading: true } }

export const Disabled: Story = { args: { disabled: true } }

/** A click opens a confirmation first; `click` is emitted only once confirmed. */
export const WithConfirmation: Story = {
  args: {
    label: 'Supprimer',
    class: 'btn-danger',
    confirmConfig: { title: 'Suppression', message: 'Confirmer la suppression de ACME ?' }
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } }
}
