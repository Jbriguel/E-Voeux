<template>
  <ModalShell @close="$emit('close')">
    <template #header>
      <div class="flex items-center text-lg text-slate-900">{{ textesData.getLocalizedText(27) }}</div>
    </template>
    <template #body>
      <div class="w-full p-1 mx-2">
          <input
            type="text"
            readonly
            class="h-14 w-full px-2 py-2 text-xs placeholder-gray-400/70 text-slate-700 rounded-md border-slate-100 z-0 pointer-events-none"
            :value="link"
            id="lienv"
          />
        </div> 
      <div class="w-full  items-center content-center  p-1">

      <ShareNetwork
        network="whatsapp"
        :url="link"
        title="E-Voeux"
        :description="`Un vœu vous attend de la part de ${prenom} pour célébrer Noël et la nouvelle année ! Cliquez sur le lien ci-dessous pour découvrir ce message spécial de Nouvel An et débuter ${annee} avec des émotions chaleureuses et positives.`"
        media="https://e-voeux.web.app/partage-evoeux.jpg"
      >
        <button
          data-action="share/whatsapp/share"
          class="sm:h-14 w-full h-12 px-2    text-center text-white rounded-md bg-green-400 hover:bg-green-500"
        >
          {{ textesData.getLocalizedText(5) }} <i class="fab fa-whatsapp"></i>
        </button>
     </ShareNetwork>
       <!-- <button @click="closeModal"
              class=" w-full my-4 px-6 py-2 font-medium text-white rounded bg-gradient-to-br from-red-400 to-red-400"
            >
            {{ textesData.getLocalizedText(9) }}
            </button> -->
     </div>
    </template>

  </ModalShell>
</template>
<script>
import { ref, reactive, watchEffect, computed } from "vue";
import { FwbButton } from "flowbite-vue";
import ModalShell from "../fun/ModalShell.vue";
import { textesDataStore } from "@/stores";
import { ANNEE } from "@/config/saison";
export default {
  name: "ShowLinkSharedModal",
  props: {
    link: {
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
    watchEffect(async () => {});
    return { textesData, annee: ANNEE };
  },
  mounted() {},
  data() {
    return {};
  },
  methods: {},
  watch: {},
  components: { FwbButton, ModalShell },
};
</script>
