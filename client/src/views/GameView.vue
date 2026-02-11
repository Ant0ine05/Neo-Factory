<template>
  <div class="game-container" @wheel="gererZoom">
    <div class="scene" :style="sceneStyle">
      <div class="iso-grid">
        <div class="base-plate"></div>
          <div v-for="(ligne, y) in map" :key="y" class="row">
            <div 
            v-for="(tuile, x) in ligne" 
            :key="x" 
            class="tile"
            :class="{ 'occupied': tuile.type !== null }"
            @click="selectionnerCase(x, y)"
            >
              <img 
                v-if="tuile.type" 
                :src="`/assets/texture/kenney_city/${tuile.type}.png`" 
                class="building-sprite"
                alt="building"
              />
            <!-- <span class="coord" v-if="tuile.type === null && zoom > 0.5">{{ x }},{{ y }}</span> -->
            </div>
          </div>
        
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Tuile {
  type: string | null
}

const tailleMap = 50
const batiments = [
  'building-a', 'building-b', 'building-c', 'building-d', 
  'building-e', 'building-f', 'building-g', 'building-h',
  'building-i', 'building-j', 'building-k', 'building-l',
  'chimney-basic', 'chimney-large', 'detail-tank'
]

const map = ref<Tuile[][]>(
  Array.from({ length: tailleMap }, () => 
    Array.from({ length: tailleMap }, () => ({ type: null }))
  )
)
const zoom = ref(1)

// Utiliser computed pour éviter de recalculer le style à chaque frame
const sceneStyle = computed(() => ({
  transform: `translate(-50%, -50%) scale(${zoom.value})`,
  willChange: 'transform' // Indique au navigateur d'optimiser cette propriété
}))

const selectionnerCase = (x: number, y: number) => {
  console.log(`Case : ${x}, ${y}`)
  if (map.value[y][x].type === null) {
    // Placer un bâtiment aléatoire
    const batimentAleatoire = batiments[Math.floor(Math.random() * batiments.length)]
    map.value[y][x].type = batimentAleatoire
  } else {
    // Enlever le bâtiment
    map.value[y][x].type = null
  }
}

// Debounce du zoom pour réduire les recalculs
let zoomTimeout: number | null = null

const gererZoom = (event: WheelEvent) => {
  event.preventDefault()
  const delta = event.deltaY > 0 ? -0.1 : 0.1
  const nouveauZoom = Math.max(0.3, Math.min(3, zoom.value + delta))
  
  // Appliquer le zoom immédiatement
  zoom.value = nouveauZoom
  
  // Désactiver will-change après l'animation
  if (zoomTimeout) clearTimeout(zoomTimeout)
  zoomTimeout = setTimeout(() => {
    // Optionnel: nettoyer will-change après 200ms
  }, 200)
}
</script>

<style scoped>
.game-container {
  background: linear-gradient(180deg, #87ceeb 0%, #e0f6ff 30%, #ffd89b 60%, #ff9966 100%);
  overflow: hidden;
  width: 100vw;
  height: 100vh;
}

/* Le socle sous la carte - Effet iceberg */
.base-plate {
  position: absolute;
  width: 2020px; /* Largeur pour couvrir toute la grille 50x50 */
  height: 2020px;
  
  top: -10px;
  left: -10px;
  
  /* Couleur de la glace/roche avec dégradé */
  background: linear-gradient(135deg, 
    #455a64 0%, 
    #546e7a 30%, 
    #607d8b 50%, 
    #546e7a 70%, 
    #455a64 100%
  );
  
  border: 4px solid #37474f;
  border-radius: 8px;
  
  /* Effet 3D profond comme un iceberg */
  box-shadow: 
    -15px 15px 0px #37474f,
    -30px 30px 0px #263238,
    -45px 45px 0px #1c2630,
    -60px 60px 80px rgba(0,0,0,0.9),
    inset -5px -5px 15px rgba(0,0,0,0.4),
    inset 5px 5px 15px rgba(255,255,255,0.1);
    
  z-index: -1;
  
  /* Texture de glace/roche */
  background-image: 
    radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(0,0,0,0.1) 0%, transparent 40%),
    radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 60%);
}
.scene {
  position: fixed;
  top: 50%;
  left: 50%;
  width: 2000px;
  height: 2000px;
  display: flex;
  justify-content: center;
  align-items: center;
  /* Forcer l'accélération GPU */
  transform-style: preserve-3d;
  backface-visibility: hidden;
}

.iso-grid {
  transform: rotateX(60deg) rotateZ(-45deg);
  transform-style: preserve-3d;
}

.row { 
  display: flex;
  /* Optimisation: éviter les recalculs */
  /* contain: layout; */
  transform-style: preserve-3d;
  pointer-events: none;
}

.tile {
  width: 40px;
  height: 40px;
  background-color: #4caf50;
  border: none; /* Supprimer la bordure */
  outline: 1px solid #388e3c; /* Utiliser outline à la place */
  outline-offset: -1px; /* Garder l'outline à l'intérieur */
  display: flex;
  justify-content: center;
  align-items: flex-end;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.2s;
  position: relative;
  /* overflow: visible; */
  /* Optimisation GPU */
  will-change: transform;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  pointer-events: auto;
}

.tile:hover {
  background-color: #66bb6a;
  transform: translateZ(10px);
}

.tile.occupied {
  /* Rend la case verte TOTALEMENT transparente */
  background-color: transparent; 
  /* Enlève la bordure verte aussi, sinon on verra un contour moche */
  outline: none; 
  box-shadow: none;
}

.building-sprite {
  position: absolute;
  
  /* 1. On place l'origine de l'image au CENTRE de la tuile */
  top: 50%;
  left: 50%;
  
  /* 2. On s'assure que l'image est assez grande */
  width: 100%; /* S'adapte à la largeur de la tuile (40px) */
  min-width: 40px; /* Sécurité */
  height: auto;
  
  /* 3. La Transformation Propre */
  transform: 
    translate(-50%, -50%) 
    rotateZ(45deg) 
    rotateX(-60deg) 
    translateY(-30%) /* Tu peux jouer entre -25% et -35% pour la hauteur */
    scale(1.25); /* <--- LE SECRET EST ICI : On agrandit pour combler les trous */

  transform-origin: center center;
  z-index: 100;
  
  /* Astuce bonus : Ajoute une transition pour quand tu poses un bâtiment */
  transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  pointer-events: none;
}

.coord {
  font-size: 8px;
  color: rgba(255,255,255,0.3);
  transform: rotateZ(45deg) rotateX(-60deg);
  pointer-events: none; /* Éviter les interactions inutiles */
}
</style>