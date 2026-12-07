import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import { ref } from 'vue'
import Mp3000DateField from '@/components/Mp3000DateField.vue'
import Mp3000Field from '@/components/Mp3000Field.vue'
import Mp3000FormModal from '@/components/Mp3000FormModal.vue'
import Mp3000Select from '@/components/Mp3000Select.vue'

const meta = {
  title: 'Components/Mp3000FormModal',
  component: Mp3000FormModal,
  args: { title: 'Nouveau coût', isShowing: true, onSubmit: fn(), onCancel: fn() },
  // a modal covers the viewport: one frame per story on the Docs page, not all stacked
  parameters: { docs: { story: { inline: false, iframeHeight: 480 } } },
  render: (args) => ({
    components: { Mp3000FormModal, Mp3000Field, Mp3000Select, Mp3000DateField },
    setup: () => ({
      args,
      cost: ref({ label: 'Licence IDE', amount: 89, typeId: 1, date: null }),
      types: [
        { value: 1, label: 'Logiciel' },
        { value: 2, label: 'Matériel' }
      ]
    }),
    template: `
      <mp3000-form-modal v-bind="args">
        <mp3000-field label="Libellé" v-model="cost.label" />
        <mp3000-field label="Montant" type="number" v-model="cost.amount" />
        <mp3000-select label="Type" :options="types" v-model="cost.typeId" />
        <mp3000-date-field label="Date" v-model="cost.date" :disabled="args.isSubmitting" />
      </mp3000-form-modal>`
  })
} satisfies Meta<typeof Mp3000FormModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithError: Story = { args: { error: 'Montant non valide' } }

export const Submitting: Story = { args: { isSubmitting: true } }

/** While the edited item is fetched. */
export const Loading: Story = { args: { title: 'Edition coût', isLoading: true } }
