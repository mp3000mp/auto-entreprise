import '@/assets/style/main.scss'

import { setup, type Preview } from '@storybook/vue3-vite'
import { createPinia } from 'pinia'
import FontAwesomeIcon from '@/misc/font-awesome'

let appCount = 0

setup((app) => {
  // Storybook mounts one Vue app per story: without a prefix, two stories of one Docs page
  // would share the ids useId() generates, and a label would focus another story's field
  app.config.idPrefix = `sb${appCount++}`
  app.use(createPinia())
  app.component('font-awesome-icon', FontAwesomeIcon)
})

const preview: Preview = {
  // a Docs page per component: its props, events and slots, from the component's own types
  tags: ['autodocs'],
  decorators: [
    (story) => ({
      components: { story },
      template: '<div class="p-3"><story /></div>'
    })
  ],
  parameters: {
    layout: 'fullscreen'
  }
}

export default preview
