<template>
  <div class="max-w-3xl mx-auto p-4">

    <!-- Botón para volver atrás -->
    <button
      @click="$router.back()"
      class="mb-4 px-4 py-2 bg-gray-700 rounded"
    >
      ← Volver
    </button>

    <!-- Loader mientras se carga -->
    <p v-if="store.loading" class="text-gray-400">Cargando receta...</p>

    <!-- Error si no se encuentra -->
    <p v-if="!store.loading && !meal" class="text-red-400">
      No se encontró la receta.
    </p>

    <!-- Contenido de la receta -->
    <div v-if="meal">
      <h1 class="text-3xl font-bold mb-2">{{ meal.strMeal }}</h1>

      <img
        :src="meal.strMealThumb"
        class="rounded-lg mb-4"
      />

      <h2 class="text-xl font-semibold mb-2">Instrucciones</h2>

      <p class="whitespace-pre-line">
        {{ meal.strInstructions }}
      </p>
    </div>

  </div>
</template>

<script setup>
// --------------------------------------------------------------
// 📌 IMPORTS
// --------------------------------------------------------------
import { useRoute } from 'vue-router'
import { useRecipesStore } from '@/stores/recipes'
import { onMounted, computed } from 'vue'

// Activamos el store
const store = useRecipesStore()

// Obtenemos el parámetro :id de la URL
const route = useRoute()

// --------------------------------------------------------------
// 📌 COMPUTED: receta actual
// --------------------------------------------------------------
const meal = computed(() =>
  store.recipes.find(r => r.idMeal === route.params.id)
)

// --------------------------------------------------------------
// 📌 AL MONTAR LA VISTA
// Si no hay recetas cargadas, las pedimos a la API
// --------------------------------------------------------------
onMounted(async () => {
  if (store.recipes.length === 0) {
    await store.fetchRecipes()
  }
})
</script>