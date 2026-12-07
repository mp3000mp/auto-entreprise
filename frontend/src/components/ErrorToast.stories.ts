import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ErrorToast from '@/components/ErrorToast.vue'
import { useNotificationStore } from '@/stores/notification'
import { NotificationTypeEnum } from '@/stores/notification/types'

const meta = {
  title: 'Components/ErrorToast',
  component: ErrorToast,
  // the toasts are fixed to the viewport's corner: one frame per story
  parameters: { docs: { story: { inline: false, iframeHeight: 260 } } },
  render: () => ({
    components: { ErrorToast },
    setup() {
      const store = useNotificationStore()
      store.notifications = []
      store.addError('Le serveur a répondu 500')
      store.addNotification(
        NotificationTypeEnum.SUCCESS,
        'Enregistré',
        'Client créé',
        'à l’instant'
      )
    },
    template: '<error-toast />'
  })
} satisfies Meta<typeof ErrorToast>

export default meta
type Story = StoryObj<typeof meta>

export const Notifications: Story = {}
