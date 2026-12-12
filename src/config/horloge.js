// Horloge partagée du site : permet à plusieurs composants de suivre le passage au 1er janvier,
// et de le SIMULER (décalage) sans toucher à la vraie date.
import { ref, computed } from "vue";
import { ANNEE } from "./saison";

export const CIBLE = new Date(ANNEE, 0, 1).getTime();
export const FIN = new Date(ANNEE + 1, 0, 1).getTime(); // le spectacle ne concerne que l'année ANNEE
export const decalage = ref(0);
export const maintenant = ref(Date.now());

let minuteur = null;
export function demarrerHorloge() {
  if (minuteur) return;
  minuteur = setInterval(() => (maintenant.value = Date.now() + decalage.value), 250);
}

export const reste = computed(() => Math.max(0, CIBLE - maintenant.value));
export const apresMinuit = computed(() => reste.value === 0);
export const enSimulation = computed(() => decalage.value !== 0);

// Simule l'approche de minuit : il reste `secondes` avant le Nouvel An.
export function simuler(actif, secondes = 14) {
  decalage.value = actif ? CIBLE - Date.now() - secondes * 1000 : 0;
  maintenant.value = Date.now() + decalage.value;
}
