import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Mp3000Field from '@/components/Mp3000Field.vue'

const meta = {
  title: 'Components/Mp3000Field',
  component: Mp3000Field,
  args: { label: 'Nom', modelValue: 'ACME' },
  // the story owns the value through v-model, which overrides this arg
  argTypes: { modelValue: { control: false } },
  render: (args) => ({
    components: { Mp3000Field },
    setup: () => ({ args, value: ref(args.modelValue) }),
    template: `
      <mp3000-field v-bind="args" v-model="value" />
      <p class="small text-body-secondary">v-model : {{ JSON.stringify(value) }}</p>`
  })
} satisfies Meta<typeof Mp3000Field>

export default meta
type Story = StoryObj<typeof meta>

export const Text: Story = {}

/** v-model gives a number, as a native number input does. */
export const Number: Story = { args: { label: 'Montant', type: 'number', modelValue: 450 } }

export const Textarea: Story = {
  args: { label: 'Commentaires', type: 'textarea', modelValue: 'Relancer en janvier' }
}

export const Password: Story = { args: { label: 'Mot de passe', type: 'password', modelValue: '' } }

export const Disabled: Story = { args: { disabled: true } }

/** Attributes such as `placeholder` reach the input. */
export const WithPlaceholder: Story = {
  render: () => ({
    components: { Mp3000Field },
    setup: () => ({ value: ref('') }),
    template: '<mp3000-field label="Nom" placeholder="ACME SAS" v-model="value" />'
  })
}

/**
 * For fields laid out in a row, as on the login page: the label is read by screen readers only,
 * and the input sits directly in the parent's flex row.
 */
export const HiddenLabelInARow: Story = {
  render: () => ({
    components: { Mp3000Field },
    setup: () => ({ user: ref(''), password: ref('') }),
    template: `
      <div class="d-flex" style="max-width: 500px">
        <mp3000-field label="Utilisateur" hide-label placeholder="Username" v-model="user" />
        <mp3000-field label="Mot de passe" hide-label type="password" placeholder="Password" class="ms-2" v-model="password" />
        <button class="btn btn-outline-primary ms-2">OK</button>
      </div>`
  })
}
