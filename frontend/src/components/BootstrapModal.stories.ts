import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import BootstrapModal from '@/components/BootstrapModal.vue'

const meta = {
  title: 'Components/BootstrapModal',
  component: BootstrapModal,
  args: { isShowing: true, 'onStop-showing': fn() },
  // a modal covers the viewport: one frame per story on the Docs page, not all stacked
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } },
  render: (args) => ({
    components: { BootstrapModal },
    setup: () => ({ args }),
    template: `
      <bootstrap-modal v-bind="args">
        <template #header><h5>Nouveau client</h5></template>
        <template #body>Contenu de la modale</template>
        <template #footer><button class="btn btn-primary">Valider</button></template>
      </bootstrap-modal>`
  })
} satisfies Meta<typeof BootstrapModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = { args: { isLoading: true } }
