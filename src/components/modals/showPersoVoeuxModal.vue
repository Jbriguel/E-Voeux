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
          <img
            :src="getImageUrl(imageIndex)"
            alt=""
            class="block h-64 w-full rounded-xl object-cover object-center shadow-md sm:h-72"
          />
          <p class="text-center text-lg leading-relaxed text-gray-800">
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
  components: { "vue-flip": VueFlip, FwbModal, createvoeuxbtn, GiftReveal, ModalShell, KodaPromo },
};
</script>
<style lang="scss"  >
* {
  font-family: 'Poppins';
} 
</style>
