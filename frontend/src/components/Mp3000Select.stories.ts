import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref, type ConcreteComponent } from 'vue'
import Mp3000Select from '@/components/Mp3000Select.vue'

const options = [
  { value: 1, label: 'Logiciel' },
  { value: 2, label: 'Matériel' },
  { value: 3, label: 'Déplacement' }
]

// Storybook's types cannot take a generic component: the stories pick numbers for its values
type Args = {
  label: string
  options: { value: number; label: string }[]
  emptyOption?: string | null
  disabled?: boolean
  loading?: boolean
  modelValue: number | null
}

const meta = {
  title: 'Components/Mp3000Select',
  component: Mp3000Select as unknown as ConcreteComponent<Args>,
  args: { label: 'Type', options, modelValue: 1 },
  argTypes: { modelValue: { control: false } },
  render: (args) => ({
    components: { Mp3000Select },
    setup: () => ({ args, value: ref(args.modelValue) }),
    template: `
      <mp3000-select v-bind="args" v-model="value" />
      <p class="small text-body-secondary">v-model : {{ JSON.stringify(value) }}</p>`
  })
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

/** The value keeps its type: a number here. */
export const Default: Story = {}

/** A filter's "any": the first option gives `null`. */
export const WithEmptyOption: Story = {
  args: { label: 'Client', emptyOption: '-', modelValue: null }
}

export const Loading: Story = { args: { loading: true } }

export const Disabled: Story = { args: { disabled: true } }
