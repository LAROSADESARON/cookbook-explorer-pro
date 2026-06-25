<script setup>
// --------------------------------------------------------------
// 📌 IMPORTAMOS EL STORE DEL PLANNER
// Este store controla qué receta está asignada a cada día.
// --------------------------------------------------------------
import { usePlannerStore } from "@/stores/planner"

// --------------------------------------------------------------
// 📌 IMPORTAMOS EL STORE DE RECETAS
// Lo usamos para obtener la lista de recetas disponibles.
// --------------------------------------------------------------
import { useRecipesStore } from "@/stores/recipes"

// --------------------------------------------------------------
// 📌 IMPORTAMOS EL COMPONENTE PlannerDayCard
// Cada tarjeta representa un día de la semana.
// --------------------------------------------------------------
import PlannerDayCard from "@/components/PlannerDayCard.vue"

// Activamos los stores
const planner = usePlannerStore()
const recipes = useRecipesStore()

// --------------------------------------------------------------
// 📌 LISTA DE DÍAS EN ORDEN
// Esta lista se usa para generar las tarjetas del planner.
// --------------------------------------------------------------
const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
]

// --------------------------------------------------------------
// 📌 CARGAMOS RECETAS AL ENTRAR EN LA VISTA
// Esto asegura que el modal tenga recetas disponibles.
// --------------------------------------------------------------
recipes.fetchRecipes()
</script>

<template>
  <div class="p-6">

    <!-- ----------------------------------------------------------
         TÍTULO PRINCIPAL
    ----------------------------------------------------------- -->
    <h1 class="text-3xl font-bold mb-6">
      Planificador semanal
    </h1>

    <!-- ----------------------------------------------------------
         ESTADÍSTICAS DEL PLANNER
         - Días con receta
         - Días vacíos
    ----------------------------------------------------------- -->
    <div class="mb-6 p-4 bg-slate-100 rounded-lg shadow">
      <p class="text-lg font-semibold">
        Días planificados: 
        <span class="text-emerald-600">{{ planner.plannedDays }}</span>
      </p>

      <p class="text-sm text-slate-600 mt-1">
        Días vacíos: 
        <span class="font-medium">{{ planner.emptyDays.join(", ") }}</span>
      </p>
    </div>

    <!-- ----------------------------------------------------------
         BOTÓN PARA RESETEAR TODA LA SEMANA
    ----------------------------------------------------------- -->
    <button
      @click="planner.clearPlanner"
      class="mb-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      Resetear semana
    </button>

    <!-- ----------------------------------------------------------
         GRID SEMANAL
         Renderiza 7 PlannerDayCard.vue
    ----------------------------------------------------------- -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <PlannerDayCard
        v-for="day in days"
        :key="day"
        :day="day"
        :meal="planner.planner[day]"
        :availableMeals="recipes.recipes"
      />
    </div>

  </div>
</template>