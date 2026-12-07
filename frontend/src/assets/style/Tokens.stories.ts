import type { Meta, StoryObj } from '@storybook/vue3-vite'

/**
 * The design values decided in `bootstrap/vars-override.scss`, as the app draws them. Colours are
 * read from Bootstrap's `--bs-*` custom properties, so this page shows what the screens get.
 */
const meta = {
  title: 'Design/Tokens',
  parameters: { layout: 'padded' }
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const colours = ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark']
const surfaces = [
  'body-color',
  'body-bg',
  'secondary-color',
  'tertiary-bg',
  'border-color',
  'link-color'
]

export const Palette: Story = {
  render: () => ({
    setup: () => ({ colours, surfaces }),
    template: `
      <h5>Couleurs</h5>
      <div class="d-flex flex-wrap gap-3 mb-4">
        <div v-for="name in colours" :key="name" class="text-center small">
          <div class="rounded border" :style="{ width: '6rem', height: '3rem', background: 'var(--bs-' + name + ')' }"></div>
          <code>--bs-{{ name }}</code>
        </div>
      </div>
      <h5>Surfaces et texte</h5>
      <div class="d-flex flex-wrap gap-3 mb-4">
        <div v-for="name in surfaces" :key="name" class="text-center small">
          <div class="rounded border" :style="{ width: '6rem', height: '3rem', background: 'var(--bs-' + name + ')' }"></div>
          <code>--bs-{{ name }}</code>
        </div>
      </div>
      <h5>Boutons</h5>
      <div class="d-flex flex-wrap gap-2">
        <button v-for="name in colours" :key="name" class="btn" :class="'btn-' + name">{{ name }}</button>
      </div>`
  })
}

export const Typography: Story = {
  render: () => ({
    template: `
      <h1>Titre h1</h1>
      <h2>Titre h2</h2>
      <h3>Titre h3</h3>
      <h4>Titre h4</h4>
      <h5>Titre h5</h5>
      <h6>Titre h6</h6>
      <p>Texte courant : un devis à 450 € HT par jour.</p>
      <p class="small">Texte .small : pied de page, aides.</p>
      <p class="text-body-secondary">Texte secondaire.</p>
      <p class="text-danger">Message d'erreur (.text-danger).</p>`
  })
}

export const Spacing: Story = {
  render: () => ({
    setup: () => ({ steps: [1, 2, 3, 4, 5] }),
    template: `
      <div v-for="step in steps" :key="step" class="d-flex align-items-center mb-2">
        <code class="me-3" style="width: 4rem">p-{{ step }}</code>
        <div class="bg-primary-subtle border border-primary-subtle d-inline-block" :class="'p-' + step">
          <div class="bg-primary" style="width: 1rem; height: 1rem"></div>
        </div>
      </div>`
  })
}
