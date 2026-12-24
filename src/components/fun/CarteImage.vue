<template>
  <!-- La carte est toujours montrée en entier (certaines ont du texte près des bords) ;
       la même image, floutée, remplit l'espace restant autour. -->
  <div class="carte-image">
    <img :src="src" alt="" aria-hidden="true" draggable="false" class="fond" />
    <img :src="src" alt="" draggable="false" class="carte" />
  </div>
</template>

<script setup>
defineProps({ src: { type: String, required: true } });
</script>

<style scoped>
.carte-image { position: relative; overflow: hidden; }
.carte-image img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.fond { object-fit: cover; filter: blur(18px); transform: scale(1.15); }
.carte { object-fit: contain; }
</style>
