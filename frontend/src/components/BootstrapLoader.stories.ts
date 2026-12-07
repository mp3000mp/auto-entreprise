import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BootstrapLoader from '@/components/BootstrapLoader.vue'

const meta = {
  title: 'Components/BootstrapLoader',
  component: BootstrapLoader
} satisfies Meta<typeof BootstrapLoader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
