<template>
  <div class="game-container">
    <div class="scene">
      <div class="iso-grid">
        <div v-for="(ligne, y) in map" :key="y" class="row">
          <div 
            v-for="(tuile, x) in ligne" 
            :key="x" 
            class="tile"
            :class="{ 'occupied': tuile === 1 }"
            @click="selectionnerCase(x, y)"
          >
            <span class="coord" v-if="tuile === 0">{{ x }},{{ y }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tailleMap = 50
const map = ref(Array.from({ length: tailleMap }, () => Array(tailleMap).fill(0)))

const selectionnerCase = (x: number, y: number) => {
  console.log(`Case : ${x}, ${y}`)
  map.value[y][x] = map.value[y][x] === 0 ? 1 : 0
}
</script>

<style scoped>
/* Le CSS de la grille (le même qu'avant) */
.scene {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 2000px;
    height: 2000px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.iso-grid {
  transform: rotateX(60deg) rotateZ(-45deg);
  transform-style: preserve-3d;
}

.row { display: flex; }

.tile {
  width: 40px; /* J'ai réduit un peu pour que ça rentre mieux */
  height: 40px;
  background-color: #4caf50;
  border: 1px solid #388e3c;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: 0.2s;
}

.tile:hover {
  background-color: #66bb6a;
  transform: translateZ(10px);
}

.tile.occupied {
  background-color: #8d6e63;
  box-shadow: 0px 0px 10px rgba(0,0,0,0.5);
  transform: translateZ(20px); /* Le bâtiment ressort plus */
}

.coord {
  font-size: 8px;
  color: rgba(255,255,255,0.3);
  transform: rotateZ(45deg) rotateX(-60deg);
}
</style>