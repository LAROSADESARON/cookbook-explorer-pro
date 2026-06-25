<template>
  <!-- NAVBAR PRINCIPAL -->
  <!-- bg-slate-900: fondo oscuro profesional -->
  <!-- text-white: texto blanco para contraste -->
  <nav class="bg-slate-900 text-white shadow-md">

    <!-- CONTENEDOR CENTRAL -->
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

      <!-- LOGO + SUBTÍTULO -->
      <div class="flex items-center gap-2">
        <span class="text-2xl font-bold text-emerald-400">
          MealPlanner
        </span>

        <span class="text-xs text-slate-300">
          Vue 3 · Pinia · Tailwind
        </span>
      </div>

      <!-- MENÚ DESKTOP -->
      <div class="hidden md:flex gap-4">

        <!-- HOME -->
        <router-link
          to="/"
          class="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-2"
          active-class="bg-emerald-500 text-white"
        >
          <!-- ICONO HOME -->
          <svg xmlns="http://www.w3.org/2000/svg" 
               class="w-5 h-5" fill="none" viewBox="0 0 24 24" 
               stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M3 12l9-9 9 9M4 10v10h6V14h4v6h6V10" />
          </svg>
          Home
        </router-link>

        <!-- BUSCAR RECETAS -->
        <router-link
          to="/search"
          class="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-2"
          active-class="bg-emerald-500 text-white"
        >
          <!-- ICONO LUPA -->
          <svg xmlns="http://www.w3.org/2000/svg"
               class="w-5 h-5" fill="none" viewBox="0 0 24 24"
               stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          Buscar recetas
        </router-link>

        <!-- PLANIFICADOR SEMANAL -->
        <router-link
          to="/planner"
          class="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-2"
          active-class="bg-emerald-500 text-white"
        >
          <!-- ICONO CALENDARIO -->
          <svg xmlns="http://www.w3.org/2000/svg"
               class="w-5 h-5" fill="none" viewBox="0 0 24 24"
               stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M8 7V3m8 4V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
          </svg>
          Planificador semanal
        </router-link>

      </div>

      <!-- BOTÓN HAMBURGUESA (MÓVIL) -->
      <button
        @click="toggleMenu"
        class="md:hidden text-3xl"
      >
        ☰
      </button>
    </div>

    <!-- MENÚ MÓVIL -->
    <div
      v-if="open"
      class="md:hidden bg-slate-800 px-4 pb-4 flex flex-col gap-3"
    >
      <!-- HOME -->
      <router-link
        @click="closeMenu"
        to="/"
        class="px-3 py-2 rounded hover:bg-slate-700 transition flex items-center gap-2"
        active-class="bg-emerald-500 text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" 
             class="w-5 h-5" fill="none" viewBox="0 0 24 24" 
             stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M3 12l9-9 9 9M4 10v10h6V14h4v6h6V10" />
        </svg>
        Home
      </router-link>

      <!-- BUSCAR RECETAS -->
      <router-link
        @click="closeMenu"
        to="/search"
        class="px-3 py-2 rounded hover:bg-slate-700 transition flex items-center gap-2"
        active-class="bg-emerald-500 text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg"
             class="w-5 h-5" fill="none" viewBox="0 0 24 24"
             stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
        </svg>
        Buscar recetas
      </router-link>

      <!-- PLANIFICADOR -->
      <router-link
        @click="closeMenu"
        to="/planner"
        class="px-3 py-2 rounded hover:bg-slate-700 transition flex items-center gap-2"
        active-class="bg-emerald-500 text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg"
             class="w-5 h-5" fill="none" viewBox="0 0 24 24"
             stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M8 7V3m8 4V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
        </svg>
        Planificador semanal
      </router-link>
    </div>

  </nav>
</template>

<script setup>
/*
  ⭐ LÓGICA DEL NAVBAR
  - open: controla si el menú móvil está abierto
  - toggleMenu(): abre/cierra el menú
  - closeMenu(): cierra el menú al hacer clic en un enlace
*/

import { ref } from 'vue'

const open = ref(false)

const toggleMenu = () => {
  open.value = !open.value
}

const closeMenu = () => {
  open.value = false
}
</script>