import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Mp3000DateField from '@/components/Mp3000DateField.vue'
import dayjs from '@/misc/dayjs'

const meta = {
  title: 'Components/Mp3000DateField',
  component: Mp3000DateField,
  args: { label: 'Date envoi', modelValue: null },
  argTypes: { modelValue: { control: false } },
  parameters: { docs: { story: { height: '420px' } } },
  render: (args) => ({
    components: { Mp3000DateField },
    setup: () => ({ args, date: ref(args.modelValue) }),
    template: `
      <mp3000-date-field v-bind="args" v-model="date" />
      <p class="small text-body-secondary">v-model : {{ date?.format('YYYY-MM-DD') ?? 'null' }}</p>`
  })
} satisfies Meta<typeof Mp3000DateField>

export default meta
type Story = StoryObj<typeof meta>

/** Clicking the label focuses the input. */
export const Empty: Story = {}

export const WithValue: Story = { args: { modelValue: dayjs('2026-12-07') } }

export const Disabled: Story = { args: { modelValue: dayjs('2026-12-07'), disabled: true } }
