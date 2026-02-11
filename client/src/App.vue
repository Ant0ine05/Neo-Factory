<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style scoped>
/* Un petit style pour la barre de menu */
header {
  /* background-color: #333;
  padding: 1rem;
  text-align: center; */
}

nav {
  display: flex;
  gap: 20px;
  justify-content: center;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: bold;
}

nav a.router-link-active {
  color: #42b883; /* Vert Vue.js quand le lien est actif */
  border-bottom: 2px solid #42b883;
}
</style>