// 📌 1. Importamos las funciones necesarias del router de Vue
// createRouter → permite crear el sistema de rutas
// createWebHistory → activa navegación moderna sin #
// --------------------------------------------------------------
import { createRouter, createWebHistory } from 'vue-router'

// --------------------------------------------------------------
// 📌 2. Importamos las vistas que representan páginas completas
// Cada ruta debe apuntar a un componente .vue dentro de /views
// --------------------------------------------------------------
import HomeView from '@/views/HomeView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import RecipeView from '@/views/RecipeView.vue'

// ⭐ IMPORTANTE: Vista del planificador semanal
import PlannerView from '@/views/PlannerView.vue'



// --------------------------------------------------------------
// 📌 3. Definimos todas las rutas de la aplicación
// Cada objeto del array "routes" representa una página accesible
// --------------------------------------------------------------
const routes = [
  {
    path: '/',                 // URL principal
    name: 'home',
    component: HomeView        // Vista que se muestra en "/"
  },

  {
    path: '/favorites',        // Página de favoritos
    name: 'favorites',
    component: FavoritesView
  },

  {
    path: '/recipe/:id',       // Página de detalles de una receta
    name: 'recipe',
    component: RecipeView,
    props: true                // Permite recibir el parámetro :id como prop
  },
{
  path: '/planner',
  name: 'planner',
  component: PlannerView
}
  // ⭐ NUEVA RUTA PARA EL PLANIFICADOR SEMANAL
  // Esta era la parte que faltaba y por eso NO aparecía en tu web.
  
  
]

// --------------------------------------------------------------
// 📌 4. Creamos el router
// - history: activa navegación moderna sin #
// - routes: lista de páginas definidas arriba
// --------------------------------------------------------------
const router = createRouter({
  history: createWebHistory(),
  routes
})

// --------------------------------------------------------------
// 📌 5. Exportamos el router para usarlo en main.js
// --------------------------------------------------------------
export default router