
// Importamos defineStore para crear un store de Pinia
import { defineStore } from 'pinia'

// Creamos un store llamado "recipes"
// Este store controla: recetas, favoritos, carga y errores
export const useRecipesStore = defineStore('recipes', {

  // -------------------------
  // ESTADO GLOBAL (state)
  // -------------------------
  // Aquí guardamos toda la información que queremos compartir
  // entre componentes sin necesidad de props.
  state: () => ({
    recipes: [],      // Lista de recetas obtenidas de la API
    favorites: [],    // Lista de recetas marcadas como favoritas
    loading: false,   // Indicador de carga (true/false)
    error: ''         // Mensaje de error si algo falla
  }),

  // -------------------------
  // ACCIONES (actions)
  // -------------------------
  // Las acciones son funciones que modifican el estado.
  // Aquí van las llamadas a API, lógica y actualizaciones.
  actions: {

    // -----------------------------------------
    // fetchRecipes(search)
    // Llama a la API para buscar recetas
    // -----------------------------------------
    async fetchRecipes(search = '') {
      this.loading = true      // Activamos indicador de carga
      this.error = ''          // Limpiamos errores previos

      try {
        // Si el usuario escribe algo → usamos search.php
        // Si no escribe nada → cargamos recetas por defecto (chicken)
        const url = search
          ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
          : `https://www.themealdb.com/api/json/v1/1/search.php?s=chicken`

        // Llamada a la API
        const res = await fetch(url)
        const data = await res.json()

        // Guardamos las recetas en el estado global
        // Si no hay resultados, devolvemos []
        this.recipes = data.meals || []

      } catch (err) {
        // Si algo falla, mostramos un mensaje de error
        this.error = 'Error al cargar recetas'
      } finally {
        // Siempre desactivamos el indicador de carga
        this.loading = false
      }
    },

    // -----------------------------------------
    // toggleFavorite(recipe)
    // Añade o quita una receta de favoritos
    // -----------------------------------------
    toggleFavorite(recipe) {
      // Buscamos si la receta ya está en favoritos
      const exists = this.favorites.find(r => r.idMeal === recipe.idMeal)

      if (exists) {
        // Si ya existe → la quitamos
        this.favorites = this.favorites.filter(r => r.idMeal !== recipe.idMeal)
      } else {
        // Si no existe → la añadimos
        this.favorites.push(recipe)
      }
    }
  }
})