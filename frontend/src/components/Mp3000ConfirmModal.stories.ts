import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import Mp3000ConfirmModal from '@/components/Mp3000ConfirmModal.vue'

const meta = {
  title: 'Components/Mp3000ConfirmModal',
  component: Mp3000ConfirmModal,
  args: {
    isShowing: true,
    confirmConfig: { title: 'Suppression', message: 'Confirmer la suppression de ACME ?' },
    onCancel: fn(),
    onConfirm: fn()
  },
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } }
} satisfies Meta<typeof Mp3000ConfirmModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const CustomButtons: Story = {
  args: {
    confirmConfig: {
      title: 'Clôture',
      message: 'Clôturer cette opportunité ?',
      confirmButtonClass: 'btn-danger',
      confirmButtonMessage: 'Clôturer',
      cancelButtonMessage: 'Garder ouverte'
    }
  }
}
