<template>
  <ModalShell @close="$emit('close')">
    <template #header>
      <h3
        class="topText bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 bg-clip-text text-2xl font-extrabold text-transparent"
      >
        {{ textesData.getLocalizedText(19) }}
      </h3>
    </template>
    <template #body>
      <GiftReveal>
        <div class="space-y-4 pb-4">
          <CarteImage :src="getImageUrl(imageIndex)" class="h-[clamp(11rem,42vh,20rem)] w-full rounded-xl shadow-md" />
          <p class="break-words text-center text-base leading-relaxed text-gray-800 sm:text-lg">
            {{ contenu }}
          </p>
          <p class="text-right text-sm italic text-gray-500">→ {{ prenom }}</p>
          <createvoeuxbtn
            @click="$emit('close')"
            class="animate-pulse"
            :btnLinkTo="'/'"
            :btnTexte="textesData.getLocalizedText(11)"
          />
          <KodaPromo variante="ligne" />
        </div>
      </GiftReveal>
    </template>
  </ModalShell>
</template>

<script>
import { ref, reactive, watchEffect, computed } from "vue";
import { FwbButton, FwbModal, FwbSelect } from "flowbite-vue";
import createvoeuxbtn from "../buttons/createvoeuxbtn.vue";
import CarteImage from "../fun/CarteImage.vue";
import GiftReveal from "../fun/GiftReveal.vue";
import KodaPromo from "../fun/KodaPromo.vue";
import ModalShell from "../fun/ModalShell.vue";
import { VueFlip } from "vue-flip";
import { urlCarte as getImageUrl } from "@/config/cartes";
import { textesDataStore } from "../../stores";
export default {
  name: "ShowPersoVoeuxModal",
  props: {
    imageIndex: {
      type: String,
      required: true,
    },
    contenu: {
      type: String,
      required: true,
    },
    prenom: {
      type: String,
      required: true,
    },
  },

  setup(props) {
    const textesData = ref(textesDataStore());
    watchEffect(() => {}); // expose the state to the template
    //

    return { getImageUrl,textesData };
  },
  mounted() {},
  data() {
    return {
      flipped: true,
    };
  },
  methods: {},
  watch: {},
  components: { "vue-flip": VueFlip, FwbModal, createvoeuxbtn, CarteImage, GiftReveal, ModalShell, KodaPromo },
};
</script>
<style lang="scss"  >
* {
  font-family: 'Poppins';
} 
</style>
