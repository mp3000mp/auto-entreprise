import './assets/style/main.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import FontAwesomeIcon from '@/misc/font-awesome'

import App from './App.vue'
import { notifyError } from '@/stores/notification/utils'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Surface errors not handled by stores (render/setup errors, stray promise rejections)
app.config.errorHandler = (err) => {
  console.error(err)
  notifyError('Unexpected error: ', err)
}
window.addEventListener('unhandledrejection', (event) => {
  console.error(event.reason)
  notifyError('Unexpected error: ', event.reason)
})

app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')
