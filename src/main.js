import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'   // prendiamo il router
import { reveal } from './utils/reveal.js'   // la direttiva v-reveal (animazioni allo scroll)

// la classe "js" sull'<html> dice al CSS: "JavaScript funziona".
// Solo in questo caso gli elementi con v-reveal partono nascosti:
// se il JS non partisse, si vedrebbero comunque tutti.
document.documentElement.classList.add('js')

const app = createApp(App)
app.use(router)                 // "accendi il router"
app.directive('reveal', reveal) // da ora in ogni pagina si può scrivere v-reveal
app.mount('#app')
