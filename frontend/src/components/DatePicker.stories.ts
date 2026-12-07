import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import DatePicker from '@/components/DatePicker.vue'
import dayjs from '@/misc/dayjs'

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  args: { modelValue: null },
  // the story owns the value through v-model, which overrides this arg
  argTypes: { modelValue: { control: false } },
  parameters: { docs: { story: { height: '420px' } } },
  render: (args) => ({
    components: { DatePicker },
    setup: () => ({ args, date: ref(args.modelValue) }),
    template: `
      <date-picker v-bind="args" v-model="date" />
      <p class="mt-2 small">v-model : {{ date?.format('YYYY-MM-DD') ?? 'null' }}</p>`
  })
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const WithValue: Story = { args: { modelValue: dayjs('2026-12-07') } }

export const Disabled: Story = { args: { modelValue: dayjs('2026-12-07'), disabled: true } }
