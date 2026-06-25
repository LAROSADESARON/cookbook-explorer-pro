<template>
  <!-- Contenedor principal -->
  <div class="max-w-5xl mx-auto p-4">

    <!-- Título -->
    <h1 class="text-3xl font-bold mb-4">Favoritos</h1>

    <!-- Si no hay favoritos -->
    <div v-if="store.favorites.length === 0">
      No tienes recetas favoritas aún.
    </div>

    <!-- Lista de favoritos -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <RecipeCard
        v-for="recipe in store.favorites"
        :key="recipe.idMeal"
        :recipe="recipe"
        @toggle-favorite="store.toggleFavorite"
      />
    </div>

  </div>
</template>

<script setup>
// Importamos el store global
import { useRecipesStore } from '../stores/recipes'

// Importamos el componente de tarjeta
import RecipeCard from '../components/RecipeCard.vue'

// Activamos el store
const store = useRecipesStore()
</script>