import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Mp3000TableHeader from '@/components/Mp3000TableHeader.vue'

const meta = {
  title: 'Components/Mp3000TableHeader',
  component: Mp3000TableHeader,
  args: { label: 'Nom' },
  render: (args) => ({
    components: { Mp3000TableHeader },
    setup: () => ({ args }),
    template:
      '<table class="table"><thead><tr><mp3000-table-header v-bind="args" /></tr></thead></table>'
  })
} satisfies Meta<typeof Mp3000TableHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Unsorted: Story = {}

export const Ascending: Story = { args: { asc: true, priority: 1 } }

/** The number is the column's rank among the sorted columns. */
export const DescendingSecondKey: Story = { args: { asc: false, priority: 2 } }
