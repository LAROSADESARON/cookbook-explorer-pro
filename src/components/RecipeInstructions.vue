<template>
  <!-- CONTENEDOR PRINCIPAL DE LAS INSTRUCCIONES -->
  <section class="space-y-4">
    <!-- 1. ESTADO DE CARGA: si aún no tenemos la receta -->
    <p v-if="!meal" class="text-slate-500">
      Cargando instrucciones...
    </p>

    <!-- 2. CUANDO YA TENEMOS LA RECETA -->
    <div v-else>
      <!-- TÍTULO -->
      <h2 class="text-xl font-semibold mb-3">
        Instrucciones paso a paso
      </h2>

      <!-- LISTA ORDENADA DE PASOS -->
      <ol class="list-decimal pl-6 space-y-2">
        <!-- Recorremos cada paso generado en la computed "steps" -->
        <li
          v-for="(step, index) in steps"
          :key="index"
          class="text-slate-700 leading-relaxed"
        >
          {{ step }}
        </li>
      </ol>

      <!-- MENSAJE POR SI NO HAY INSTRUCCIONES -->
      <p v-if="steps.length === 0" class="text-slate-500 mt-2">
        No hay instrucciones disponibles para esta receta.
      </p>
    </div>
  </section>
</template>

<script>
export default {
  // Nombre interno del componente
  name: "RecipeInstructions",

  // 1. RECIBIMOS LA RECETA DESDE EL PADRE (vista/layout)
  props: {
    meal: {
      type: Object,
      default: null
    }
  },

  // 2. PROCESAMOS LAS INSTRUCCIONES EN UNA LISTA DE PASOS
  computed: {
    steps() {
      // Si no hay receta o no hay texto de instrucciones → devolvemos array vacío
      if (!this.meal || !this.meal.strInstructions) return []

      // strInstructions suele venir como un texto largo con saltos de línea
      // Ejemplo:
      // "Step 1...\nStep 2...\nStep 3..."
      return this.meal.strInstructions
        .split(/\r?\n/)          // Separamos por salto de línea
        .map(step => step.trim()) // Quitamos espacios al inicio y final
        .filter(step => step !== "") // Eliminamos líneas vacías
    }
  }
}
</script>

<style scoped>
/* Opcional: estilos propios del componente */
</style>