<template>
  <div class="mx-auto mt-6 w-full max-w-sm sm:w-fit sm:max-w-none" role="timer" :aria-label="`${textesData.getLocalizedText(35)}`">
    <p v-if="termine" class="fete topText text-2xl sm:text-3xl">
      ✨ {{ textesData.getLocalizedText(36) }} ✨
    </p>
    <template v-else>
      <div class="flex justify-center gap-2 sm:gap-3">
        <div v-for="u in unites" :key="u.cle" class="bloc">
          <span class="chiffre">{{ String(u.valeur).padStart(2, "0") }}</span>
          <span class="libelle">{{ u.libelle }}</span>
        </div>
      </div>
      <p class="mt-2 text-sm opacity-90">{{ textesData.getLocalizedText(35) }} {{ annee }}</p>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { textesDataStore } from "@/stores";
import { ANNEE } from "@/config/saison";
import { reste, apresMinuit, demarrerHorloge } from "@/config/horloge";

const textesData = ref(textesDataStore());
const annee = ANNEE;
const termine = apresMinuit;

onMounted(demarrerHorloge);

const unites = computed(() => {
  const s = Math.floor(reste.value / 1000);
  return [
    { cle: "j", valeur: Math.floor(s / 86400), libelle: textesData.value.getLocalizedText(31) },
    { cle: "h", valeur: Math.floor((s % 86400) / 3600), libelle: textesData.value.getLocalizedText(32) },
    { cle: "m", valeur: Math.floor((s % 3600) / 60), libelle: textesData.value.getLocalizedText(33) },
    { cle: "s", valeur: s % 60, libelle: textesData.value.getLocalizedText(34) },
  ];
});
</script>

<style scoped>
.topText {
  font-family: "Mountains of Christmas", serif;
}
.fete { animation: fete-pulse 1.4s ease-in-out infinite alternate; }
@keyframes fete-pulse { from { transform: scale(1); } to { transform: scale(1.06); } }
.bloc {
  display: flex;
  min-width: 0;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 0.6rem;
  border-radius: 0.75rem;
  background: rgb(255 255 255 / 0.14);
  border: 1px solid rgb(255 255 255 / 0.25);
  backdrop-filter: blur(6px);
}
.chiffre {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
@media (min-width: 400px) { .bloc { min-width: 4.2rem; flex: none; } }
@media (max-width: 359px) { .chiffre { font-size: 1.4rem; } .libelle { font-size: 0.55rem; letter-spacing: 0; } .bloc { padding: 0.4rem 0.3rem; } }
.libelle {
  font-size: 0.65rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
}
</style>
