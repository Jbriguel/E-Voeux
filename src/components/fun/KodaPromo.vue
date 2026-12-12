<template>
  <!-- Très discret. Variante « carte » : petite pastille à l'accueil. Variante « ligne » : simple ligne de texte sous une carte reçue. -->
  <a
    v-if="KODA.actif"
    :href="lien"
    target="_blank"
    rel="noopener noreferrer sponsored"
    :class="variante === 'carte' ? 'pastille' : 'ligne'"
  >
    <template v-if="variante === 'carte'">
      <img :src="KODA.logo" :alt="KODA.nom" loading="lazy" />
      <span class="badge">{{ textesData.getLocalizedText(46) }}</span>
      <span class="phrase">{{ textesData.getLocalizedText(47) }}</span>
      <span aria-hidden="true">→</span>
    </template>
    <template v-else>
      <span class="badge">{{ textesData.getLocalizedText(46) }}</span>
      {{ textesData.getLocalizedText(50) }} →
    </template>
  </a>
</template>

<script setup>
import { ref, computed } from "vue";
import { textesDataStore } from "@/stores";
import { KODA, lienPartenaire } from "@/config/partenaires";

const props = defineProps({ variante: { type: String, default: "carte" } });
const textesData = ref(textesDataStore());
const lien = computed(() => lienPartenaire(KODA, props.variante === "carte" ? "accueil" : "carte-recue"));
</script>

<style scoped>
.pastille {
  display: flex; width: fit-content; max-width: 100%; align-items: center; gap: 0.5rem;
  margin: 1.25rem auto 0; padding: 0.25rem 0.7rem 0.25rem 0.3rem;
  border-radius: 9999px; font-size: 0.72rem; color: rgb(255 255 255 / 0.78);
  background: rgb(15 23 42 / 0.28); border: 1px solid rgb(255 255 255 / 0.14);
  opacity: 0.8; transition: 0.2s;
}
.pastille:hover, .pastille:focus-visible { opacity: 1; color: #fff; background: rgb(15 23 42 / 0.5); }
.pastille img { height: 1.35rem; width: 2.6rem; padding: 0.1rem 0.25rem; border-radius: 9999px; object-fit: contain; background: #fff; }
.phrase { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.badge { flex: none; font-size: 0.58rem; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.75; }

.ligne { display: block; margin-top: 0.15rem; text-align: center; font-size: 0.68rem; line-height: 1.3; color: #94a3b8; }
.ligne .badge { margin-right: 0.3rem; color: #94a3b8; }
.ligne:hover, .ligne:focus-visible { color: #1f66c2; text-decoration: underline; }
.pastille:focus-visible, .ligne:focus-visible { outline: 2px solid #93c5fd; outline-offset: 2px; }
</style>
