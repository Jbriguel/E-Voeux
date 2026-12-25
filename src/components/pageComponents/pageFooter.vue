<template>
  <footer
    class="pied-page z-20 flex w-full justify-center bg-gray-900/40 px-3 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] text-gray-200 backdrop-blur-md"
  >
    <p class="text-center text-[11px] leading-tight sm:text-sm">
      <i class="far fa-copyright text-secondary"></i>&nbsp;{{ textesData.getLocalizedText(3) }}
      <i class="fab fa-empire fa-spin hidden sm:inline"></i> &amp; Joseph Briguel
      <i class="fab fa-battle-net fa-spin hidden sm:inline"></i>. {{ textesData.getLocalizedText(4) }}
      <RouterLink to="/confidentialite" class="ml-2 underline underline-offset-2 opacity-80 hover:opacity-100">{{ textesData.getLocalizedText(55) }}</RouterLink>
    </p>
  </footer>
</template>

<script>
import { ref } from "vue";
import { textesDataStore } from "@/stores";
export default {
  name: "PageFooter",
  setup() {
    const textesData = ref(textesDataStore());
    return { textesData };
  },
};
</script>

<style scoped>
/* Téléphone couché : le pied de page ne reste pas collé, il cacherait le contenu. */
@media (max-height: 500px) { .pied-page { position: relative; } }
</style>
