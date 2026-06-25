<template>
  <div class="bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-[1.02] transition">

    <img :src="recipe.strMealThumb" class="rounded-lg mb-3" />

    <h3 class="text-xl font-bold mb-2">{{ recipe.strMeal }}</h3>

    <button
      @click="toggle"
      class="px-3 py-1 rounded bg-yellow-500 text-black font-semibold mb-2"
    >
      ☆ Favorito
    </button>

    <router-link
      :to="`/recipe/${recipe.idMeal}`"
      class="block text-blue-400 hover:underline"
    >
      Ver detalles →
    </router-link>

  </div>
</template>

<script setup>
const props = defineProps({
  recipe: Object
})

const emit = defineEmits(['toggle-favorite'])

function toggle() {
  emit('toggle-favorite', props.recipe)
}
</script>