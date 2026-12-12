<template>
  <div v-if="!ouvert" class="flex flex-col items-center py-8 text-center">
    <button
      type="button"
      class="gift"
      :aria-label="textesData.getLocalizedText(30)"
      @click="ouvrir"
    >
      <span aria-hidden="true">🎁</span>
    </button>
    <p class="mt-4 text-lg font-semibold text-gray-800">
      {{ textesData.getLocalizedText(29) }}
    </p>
    <p class="text-sm text-gray-500">{{ textesData.getLocalizedText(30) }}</p>
  </div>
  <slot v-else />
</template>

<script setup>
import { ref } from "vue";
import { textesDataStore } from "@/stores";
import { lancerConfettis } from "@/js/functions/confetti";

const textesData = ref(textesDataStore());
const ouvert = ref(false);

function ouvrir() {
  ouvert.value = true;
  lancerConfettis();
}
</script>

<style scoped>
.gift {
  font-size: 7rem;
  line-height: 1;
  background: none;
  border: none;
  cursor: pointer;
  animation: gift-wiggle 1.8s ease-in-out infinite;
  filter: drop-shadow(0 6px 8px rgb(0 0 0 / 0.25));
}
.gift:active {
  transform: scale(0.9);
}
@keyframes gift-wiggle {
  0%, 60%, 100% { transform: rotate(0) scale(1); }
  70% { transform: rotate(-8deg) scale(1.06); }
  80% { transform: rotate(8deg) scale(1.06); }
  90% { transform: rotate(-4deg) scale(1.03); }
}
@media (prefers-reduced-motion: reduce) {
  .gift { animation: none; }
}
</style>
