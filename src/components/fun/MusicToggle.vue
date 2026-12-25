<template>
  <button
    type="button"
    class="music"
    :class="{ on: enCours }"
    :aria-pressed="enCours"
    :aria-label="enCours ? textesData.getLocalizedText(40) : textesData.getLocalizedText(39)"
    :title="enCours ? textesData.getLocalizedText(40) : textesData.getLocalizedText(39)"
    @click="basculer"
  >
    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M9 17.5V6.2l10-2v11.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx="6.8" cy="17.5" r="2.6" />
      <circle cx="16.8" cy="15.5" r="2.6" />
    </svg>
    <span v-if="!enCours" class="barre" aria-hidden="true"></span>
  </button>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { textesDataStore } from "@/stores";
import { demarrerMusique, arreterMusique } from "@/js/functions/musicBox";

// Musique active par défaut. Seule une coupure explicite de la personne (« 0 ») la désactive pour les visites suivantes.
const CLE = "evoeux_musique";
const GESTES = ["pointerdown", "keydown", "touchstart"];
const textesData = ref(textesDataStore());
const enCours = ref(false);

function lancer() {
  return demarrerMusique().then((ok) => (enCours.value = ok));
}

async function basculer() {
  if (enCours.value) {
    arreterMusique();
    enCours.value = false;
    localStorage.setItem(CLE, "0");
  } else {
    localStorage.setItem(CLE, "1");
    await lancer();
  }
}

// Les navigateurs interdisent le son avant un premier geste : on le lance dès que l'utilisateur
// touche la page (sauf sur le bouton musique lui-même, qui gère son propre clic).
function surGeste(e) {
  if (e.target?.closest?.(".music")) return;
  retirerGestes();
  if (localStorage.getItem(CLE) !== "0") lancer();
}
function retirerGestes() {
  GESTES.forEach((g) => window.removeEventListener(g, surGeste, true));
}

onMounted(() => {
  if (localStorage.getItem(CLE) === "0") return;
  lancer(); // aboutit tout de suite si le navigateur l'autorise, sinon au premier geste
  GESTES.forEach((g) => window.addEventListener(g, surGeste, true));
});
onBeforeUnmount(() => {
  retirerGestes();
  arreterMusique();
});
</script>

<style scoped>
.music {
  position: fixed;
  right: 0.75rem;
  bottom: 3.25rem;
  z-index: 30;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  color: #fff;
  background: rgb(15 23 42 / 0.5);
  border: 1px solid rgb(255 255 255 / 0.3);
  backdrop-filter: blur(8px);
  transition: 0.2s;
}
.music:hover { background: rgb(15 23 42 / 0.7); }
/* Téléphone (debout ou couché) : dans la barre du haut, pour ne rien recouvrir. */
@media (max-width: 640px), (max-height: 500px) { .music { bottom: auto; top: 0.3rem; right: 0.5rem; width: 2.5rem; height: 2.5rem; } }
.music:focus-visible { outline: 2px solid #93c5fd; outline-offset: 2px; }
.music.on { background: rgb(220 38 38 / 0.75); animation: pulse-music 2s ease-in-out infinite; }
.barre {
  position: absolute;
  width: 1.7rem;
  height: 2px;
  background: currentColor;
  transform: rotate(-45deg);
  border-radius: 2px;
}
@keyframes pulse-music {
  0%, 100% { box-shadow: 0 0 0 0 rgb(248 113 113 / 0.5); }
  50% { box-shadow: 0 0 0 8px rgb(248 113 113 / 0); }
}
@media (prefers-reduced-motion: reduce) { .music.on { animation: none; } }
</style>
