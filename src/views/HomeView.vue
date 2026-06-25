<template>
  <!-- Contenedor principal centrado -->
  <div class="max-w-5xl mx-auto p-4">

    <!-- Título de la página -->
    <h1 class="text-3xl font-bold mb-4">CookBook Explorer Pro</h1>

    <!-- INPUT DE BÚSQUEDA -->
    <!-- v-model = conecta el input con la variable "search" -->
    <!-- @input = cada vez que escribes, llama a searchRecipes() -->
    <input
      v-model="search"
      @input="searchRecipes"
      type="text"
      placeholder="Buscar recetas..."
      class="w-full p-2 rounded bg-gray-800 text-white mb-4"
    />

    <!-- MENSAJE DE CARGA -->
    <div v-if="store.loading">Cargando recetas...</div>

    <!-- MENSAJE DE ERROR -->
    <div v-if="store.error" class="text-red-400">{{ store.error }}</div>

    <!-- GRID DE TARJETAS -->
    <!-- v-for = recorre todas las recetas -->
    <!-- RecipeCard = componente que muestra cada receta -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <RecipeCard
        v-for="recipe in store.recipes"
        :key="recipe.idMeal"
        :recipe="recipe"
        @toggle-favorite="store.toggleFavorite"
      />
    </div>

  </div>
</template>

<script setup>
// Importamos ref para variables reactivas
import { ref } from 'vue'

// Importamos el store global de recetas
import { useRecipesStore } from '../stores/recipes'

// Importamos el componente de tarjeta
import RecipeCard from '../components/RecipeCard.vue'

// Activamos el store
const store = useRecipesStore()

// Variable reactiva para el buscador
const search = ref('')

// Función que llama a la API cada vez que escribes
function searchRecipes() {
  store.fetchRecipes(search.value)
}

// Cargar recetas al entrar en la página
store.fetchRecipes()
</script>