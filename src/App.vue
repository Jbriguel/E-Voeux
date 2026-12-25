<script>
import { RouterLink, RouterView, useRoute } from "vue-router";
import { ref, watchEffect } from "vue";
import Snowfall from "@/components/fun/Snowfall.vue";
import SantaFlyby from "@/components/fun/SantaFlyby.vue";
import MusicToggle from "@/components/fun/MusicToggle.vue";
import NouvelAnShow from "@/components/fun/NouvelAnShow.vue";
import { demarrerHorloge } from "@/config/horloge";
import { getBrowserLanguage } from "@/js/functions/allFonctions";
import { compterVisiteur } from "@/js/firebase/visiteurs";
export default {
  components: { Snowfall, SantaFlyby, MusicToggle, NouvelAnShow },
  setup() {
    function getUrlData() {const route = useRoute();
      console.log("data : ", route.query);
      return true;
    }

    return { getUrlData };
  },
  mounted() {
    document.documentElement.lang = getBrowserLanguage(); // lecteurs d'écran et traduction automatique
    demarrerHorloge();
    this.getUrlData();
    setTimeout(compterVisiteur, 3000); // après l'affichage de la page
  },
};
</script>

<template>
  <Snowfall />
  <SantaFlyby />
  <MusicToggle />
  <NouvelAnShow />
  <main>
    <RouterView />
  </main>
</template>

<style lang="scss">
@import "@/assets/base.css";

 #here {
   margin: 0 auto;
   background-color: white;
   font-weight: normal;
   font-family: "Poppins";
   min-height: 100vh;
   margin-bottom: 0px;
 }
* {
  font-family: 'Poppins';
}

.textBlackShadow {
  --tw-drop-shadow: drop-shadow(0 10px 8px rgba(0, 0, 0, 0.344))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale)
    var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia)
    var(--tw-drop-shadow);
}
.textwhiteShadow {
  --tw-drop-shadow: drop-shadow(0 10px 8px rgba(0, 0, 0, 0.344))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale)
    var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia)
    var(--tw-drop-shadow);
}
</style>
