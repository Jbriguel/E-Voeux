<template>
  <div
    v-if="envol"
    :key="vol"
    class="santa"
    :style="{ '--y0': depart + 'vh', '--y1': arrivee + 'vh' }"
    aria-hidden="true"
  >
    <img :src="source" alt="" class="santa-bob block w-full" draggable="false" />
  </div>
</template>

<script setup>
// Le Père Noël traverse le ciel de temps en temps, à partir d'une VRAIE image fournie
// dans public/ (santa.webp, sinon santa.png) : un traîneau et des rennes, fond transparent,
// orientés vers la droite. Sans fichier valide, rien ne s'affiche.
// Désactivé si l'utilisateur a demandé de réduire les animations.
import { ref, onMounted, onBeforeUnmount } from "vue";
import { modeEco } from "@/config/economie";

const CANDIDATS = ["santa.webp", "santa.png"].map((n) => import.meta.env.BASE_URL + n);
const DUREE_VOL_MS = 18000;

const source = ref("");
const envol = ref(false);
const depart = ref(55);
const arrivee = ref(10);
const vol = ref(0);
let minuteur = null;
let arrete = false;

function essayer(i = 0) {
  if (i >= CANDIDATS.length) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(CANDIDATS[i]);
    img.onerror = () => resolve(essayer(i + 1));
    img.src = CANDIDATS[i];
  });
}

function lancer() {
  if (arrete) return;
  if (document.hidden) return programmer(15000);
  depart.value = 45 + Math.random() * 20; // part bas dans le ciel
  arrivee.value = 6 + Math.random() * 8; // et s'éloigne vers le haut
  vol.value++;
  envol.value = true;
  minuteur = setTimeout(() => {
    envol.value = false;
    programmer(40000 + Math.random() * 35000);
  }, DUREE_VOL_MS);
}
function programmer(delai) {
  minuteur = setTimeout(lancer, delai);
}

onMounted(async () => {
  if (modeEco || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  // L'image n'est demandée qu'une fois la page installée, pour ne pas concurrencer le contenu.
  await new Promise((ok) => (window.requestIdleCallback ? window.requestIdleCallback(ok, { timeout: 4000 }) : setTimeout(ok, 2500)));
  source.value = (await essayer()) ?? "";
  if (source.value && !arrete) programmer(3500);
});
onBeforeUnmount(() => {
  arrete = true;
  clearTimeout(minuteur);
});
</script>

<style scoped>
.santa {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  width: clamp(150px, 22vw, 300px);
  pointer-events: none;
  transform-origin: 0 0;
  animation: santa-traversee 18s linear forwards;
  will-change: transform;
}
.santa-bob {
  animation: santa-bob 2.6s ease-in-out infinite alternate;
  filter: drop-shadow(0 4px 6px rgb(0 0 0 / 0.3));
}
@keyframes santa-traversee {
  from { transform: translate3d(-105%, var(--y0), 0) scale(1); }
  to { transform: translate3d(100vw, var(--y1), 0) scale(0.45); }
}
@keyframes santa-bob {
  from { transform: translateY(-5px) rotate(-1.6deg); }
  to { transform: translateY(6px) rotate(0.8deg); }
}
</style>
