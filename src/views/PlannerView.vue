<template>
  <div class="max-w-5xl mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Planificador Semanal</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="day in days"
        :key="day.key"
        class="bg-gray-800 p-4 rounded-lg shadow"
      >
        <h2 class="text-xl font-semibold mb-3">{{ day.label }}</h2>

        <!-- Si hay receta asignada -->
        <div v-if="planner[day.key]" class="bg-gray-700 p-3 rounded mb-3">
          <h3 class="font-bold">{{ planner[day.key].strMeal }}</h3>
          <img
            :src="planner[day.key].strMealThumb"
            class="rounded mt-2"
          />

          <button
            @click="clearDay(day.key)"
            class="mt-3 px-3 py-1 bg-red-600 rounded"
          >
            Quitar receta
          </button>
        </div>

        <!-- Si NO hay receta -->
        <div v-else class="text-gray-400 mb-3">
          No hay receta asignada.
        </div>

        <!-- Botón para añadir receta -->
        <button
          @click="selectDay(day.key)"
          class="px-3 py-2 bg-blue-600 rounded w-full"
        >
          Añadir receta
        </button>
      </div>
    </div>

    <!-- Modal de selección de recetas -->
    <div
      v-if="selectedDay"
      class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center"
    >
      <div class="bg-gray-900 p-6 rounded-lg max-w-lg w-full">
        <h2 class="text-2xl font-bold mb-4">Selecciona una receta</h2>

        <div class="max-h-80 overflow-y-auto space-y-4">
          <div
            v-for="recipe in store.recipes"
            :key="recipe.idMeal"
            class="bg-gray-800 p-3 rounded flex items-center gap-3"
          >
            <img
              :src="recipe.strMealThumb"
              class="w-16 h-16 rounded"
            />
            <div class="flex-1">
              <h3 class="font-semibold">{{ recipe.strMeal }}</h3>
            </div>

            <button
              @click="assignRecipe(recipe)"
              class="px-3 py-1 bg-green-600 rounded"
            >
              Elegir
            </button>
          </div>
        </div>

        <button
          @click="selectedDay = null"
          class="mt-4 px-4 py-2 bg-gray-700 rounded w-full"
        >
          Cancelar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRecipesStore } from '@/stores/recipes'

const store = useRecipesStore()

// Días de la semana
const days = [
  { key: 'monday', label: 'Lunes' },
  { key: 'tuesday', label: 'Martes' },
  { key: 'wednesday', label: 'Miércoles' },
  { key: 'thursday', label: 'Jueves' },
  { key: 'friday', label: 'Viernes' },
  { key: 'saturday', label: 'Sábado' },
  { key: 'sunday', label: 'Domingo' }
]

// Estado del planificador
const planner = ref({
  monday: null,
  tuesday: null,
  wednesday: null,
  thursday: null,
  friday: null,
  saturday: null,
  sunday: null
})

// Día seleccionado para asignar receta
const selectedDay = ref(null)

// Seleccionar día
const selectDay = (day) => {
  selectedDay.value = day
}

// Asignar receta
const assignRecipe = (recipe) => {
  planner.value[selectedDay.value] = recipe
  selectedDay.value = null
}

// Limpiar día
const clearDay = (day) => {
  planner.value[day] = null
}

// Guardar en localStorage
watch(planner, () => {
  localStorage.setItem('planner', JSON.stringify(planner.value))
}, { deep: true })

// Cargar desde localStorage
onMounted(async () => {
  if (store.recipes.length === 0) {
    await store.fetchRecipes()
  }

  const saved = localStorage.getItem('planner')
  if (saved) {
    planner.value = JSON.parse(saved)
  }
})
</script>

<style scoped>
/* Opcional: estilos extra */
</style>