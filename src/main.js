// Importamos la función para crear la app de Vue
import { createApp } from 'vue'

// Importamos Pinia (gestor de estado global)
import { createPinia } from 'pinia'

// Importamos el router (navegación entre páginas)
import router from './router'

// Importamos el componente raíz de la aplicación
import App from './App.vue'

// Importamos Tailwind (estilos)
import './style.css'

// Creamos la aplicación Vue
const app = createApp(App)

// Activamos Pinia dentro de la app
app.use(createPinia())

// Activamos el router dentro de la app
app.use(router)

// Montamos la app en el div con id="app"
app.mount('#app')