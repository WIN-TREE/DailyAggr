import App from './App.vue'
import Varlet from '@varlet/ui'
import { createApp } from 'vue'
import '@varlet/ui/es/style'
import '../fonts/font.css'

createApp(App).use(Varlet).mount('#app')