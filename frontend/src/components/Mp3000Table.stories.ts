import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Mp3000Table from '@/components/Mp3000Table.vue'
import Mp3000TableHeader from '@/components/Mp3000TableHeader.vue'

const meta = {
  title: 'Components/Mp3000Table',
  component: Mp3000Table,
  render: (args) => ({
    components: { Mp3000Table, Mp3000TableHeader },
    setup: () => ({ args }),
    template: `
      <mp3000-table v-bind="args">
        <template #filters>
          <div class="col-auto"><button class="btn btn-primary">Nouveau</button></div>
        </template>
        <template #header>
          <tr>
            <mp3000-table-header label="Nom" :asc="true" :priority="1" />
            <mp3000-table-header label="Ville" />
          </tr>
        </template>
        <template #body>
          <tr><td>ACME</td><td>Lyon</td></tr>
          <tr><td>Globex</td><td>Paris</td></tr>
          <tr><td>Initech</td><td>Nantes</td></tr>
        </template>
      </mp3000-table>`
  })
} satisfies Meta<typeof Mp3000Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loading: Story = { args: { isLoading: true } }
