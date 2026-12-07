import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import Mp3000Icon from '@/components/Mp3000Icon.vue'

// `title` is an attribute, not a prop: it labels the link and is its accessible name
type Args = InstanceType<typeof Mp3000Icon>['$props'] & { title: string }

const meta = {
  title: 'Components/Mp3000Icon',
  component: Mp3000Icon,
  args: { icon: 'pen-to-square', title: 'Editer', onClick: fn() }
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

export const Edit: Story = {}

export const Loading: Story = { args: { icon: 'trash', title: 'Supprimer', isLoading: true } }

export const WithConfirmation: Story = {
  args: {
    icon: 'trash',
    title: 'Supprimer',
    confirmConfig: { title: 'Suppression', message: 'Confirmer la suppression de ACME ?' }
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } }
}
