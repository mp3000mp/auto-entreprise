import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  framework: {
    name: '@storybook/vue3-vite',
    // vue-docgen-api, the default, is deprecated and goes away in Storybook 11
    options: { docgen: { plugin: 'vue-component-meta', tsconfig: 'tsconfig.app.json' } }
  },
  // Next to the component, like its test: a story gets renamed and moved along with it
  stories: ['../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  core: {
    // Storybook reports usage to its servers by default (the dev script also skips its update
    // check; the manager still fetches its "what's new" feed, which sends only the version)
    disableTelemetry: true
  }
}

export default config
