<template>
  <!-- 
    CONTENEDOR PRINCIPAL DE LA APLICACIÓN
    Aquí dentro va TODO lo que se muestra en pantalla.
  -->
  <div>

    <!-- 
      NAVBAR SUPERIOR
      - bg-emerald-600 → fondo verde esmeralda
      - p-4 → padding
      - flex → coloca los elementos en fila
      - gap-8 → espacio entre Inicio y Favoritos
      - text-white → texto blanco
      - text-xl → fuente grande
      - font-semibold → fuente más gruesa
    -->
    <nav class="bg-emerald-600 p-4 flex gap-8 text-white text-xl font-semibold">
      <!-- router-link → enlaces internos sin recargar la página -->
      <router-link to="/" class="hover:underline">Inicio</router-link>
      <router-link to="/favorites" class="hover:underline">Favoritos</router-link>
    </nav>

    <!-- 
      router-view → aquí se cargan las vistas dinámicamente
      Ejemplo:
      - HomeView.vue cuando estás en "/"
      - FavoritesView.vue cuando estás en "/favorites"
      - RecipeView.vue cuando estás en "/recipe/:id"
    -->
    <router-view />
  </div>
</template>

<!-- 
  SCRIPT SETUP
  Este archivo NO necesita lógica.
  No importamos Navbar porque NO lo estamos usando.
-->
<script setup>
</script>